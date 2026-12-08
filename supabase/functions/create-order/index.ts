import { createClient } from "@supabase/supabase-js";
import { corsResponse, jsonResponse } from "../_shared/http.ts";

const paymentMethods = new Set([
  "Pagamento na entrega",
  "Pix",
  "Cartão",
  "Dinheiro",
]);

class InputError extends Error {}

function readText(
  value: unknown,
  field: string,
  maxLength: number,
  required = true,
): string | null {
  if (typeof value !== "string") {
    throw new InputError(`Campo inválido: ${field}.`);
  }
  const text = value.trim();
  if (required && !text) throw new InputError(`Preencha o campo: ${field}.`);
  if (text.length > maxLength) {
    throw new InputError(`O campo ${field} excede o tamanho permitido.`);
  }
  return text || null;
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
}

async function sendMetaLead(
  request: Request,
  data: Record<string, unknown>,
): Promise<void> {
  const pixelId = Deno.env.get("META_PIXEL_ID");
  const accessToken = Deno.env.get("META_CAPI_ACCESS_TOKEN");
  if (!pixelId || !accessToken) return;

  const phone = String(data.telefone ?? "").replace(/\D/g, "");
  const normalizedPhone = phone && !phone.startsWith("55")
    ? `55${phone}`
    : phone;
  const userData: Record<string, unknown> = {};
  const email = String(data.email ?? "").trim().toLowerCase();
  if (email) userData.em = [await sha256(email)];
  if (normalizedPhone) userData.ph = [await sha256(normalizedPhone)];

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const userAgent = request.headers.get("user-agent");
  if (ip) userData.client_ip_address = ip;
  if (userAgent) userData.client_user_agent = userAgent;

  const fbp = readText(data.fbp ?? "", "fbp", 255, false);
  const fbc = readText(data.fbc ?? "", "fbc", 255, false);
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const siteUrl = Deno.env.get("SITE_URL");
  let sourceUrl: string | undefined;
  try {
    const candidate = new URL(String(data.event_source_url ?? ""));
    if (siteUrl && candidate.origin === new URL(siteUrl).origin) {
      sourceUrl = candidate.href;
    }
  } catch {
    sourceUrl = undefined;
  }

  const event = {
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: data.meta_event_id,
    action_source: "website",
    user_data: userData,
    custom_data: {
      currency: "BRL",
      value: Number(data.total),
      content_ids: [data.produto_id],
      content_name: data.produto_nome,
      content_type: "product",
      order_code: data.codigo,
    },
    ...(sourceUrl ? { event_source_url: sourceUrl } : {}),
  };

  const version = Deno.env.get("META_GRAPH_API_VERSION") || "v26.0";
  const url = new URL(
    `https://graph.facebook.com/${version}/${
      encodeURIComponent(pixelId)
    }/events`,
  );
  url.searchParams.set("access_token", accessToken);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: [event] }),
    signal: AbortSignal.timeout(4000),
  });

  if (!response.ok) {
    console.error(
      "Meta Conversions API request failed:",
      response.status,
      await response.text(),
    );
  }
}

Deno.serve(async (request: Request) => {
  const preflight = corsResponse(request);
  if (preflight) return preflight;
  if (request.method !== "POST") {
    return jsonResponse(request, {
      success: false,
      message: "Método inválido.",
    }, 405);
  }

  let payload: Record<string, unknown>;
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 20000) {
      return jsonResponse(request, {
        success: false,
        message: "A solicitação excede o tamanho permitido.",
      }, 413);
    }
    const rawBody = await request.text();
    if (rawBody.length > 20000) {
      return jsonResponse(request, {
        success: false,
        message: "A solicitação excede o tamanho permitido.",
      }, 413);
    }
    const body: unknown = JSON.parse(rawBody);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new Error();
    }
    payload = body as Record<string, unknown>;
  } catch {
    return jsonResponse(request, {
      success: false,
      message: "Dados inválidos.",
    }, 400);
  }

  let order: Record<string, unknown>;
  try {
    const nome = readText(payload.nome, "nome", 180)!;
    const telefone = readText(payload.telefone, "telefone", 40)!;
    const documento = readText(payload.documento, "documento", 30)!;
    const cep = readText(payload.cep, "cep", 20)!;
    const estado = readText(payload.estado, "estado", 2)!.toUpperCase();
    const cidade = readText(payload.cidade, "cidade", 100)!;
    const bairro = readText(payload.bairro, "bairro", 120)!;
    const endereco = readText(payload.endereco, "endereco", 255)!;
    const numero = readText(payload.numero, "numero", 30)!;
    const email = readText(payload.email ?? "", "email", 180, false);
    const complemento = readText(
      payload.complemento ?? "",
      "complemento",
      150,
      false,
    );
    const pagamento = readText(payload.pagamento ?? "", "pagamento", 60, false);
    const observacoes = readText(
      payload.observacoes ?? "",
      "observacoes",
      2000,
      false,
    );
    const produtoId = readText(payload.produto_id, "produto_id", 120)!;
    const quantityText = readText(
      String(payload.quantidade ?? ""),
      "quantidade",
      4,
    )!;
    const quantidade = Number(quantityText);
    const digits = (value: string) => value.replace(/\D/g, "");

    if (
      !/^\d+$/.test(quantityText) || !Number.isSafeInteger(quantidade) ||
      quantidade < 1 || quantidade > 1000
    ) {
      throw new InputError("A quantidade deve ser um número entre 1 e 1000.");
    }
    if (!/^[A-Z]{2}$/.test(estado)) {
      throw new InputError("Informe uma sigla de estado válida.");
    }
    if (digits(cep).length !== 8) {
      throw new InputError("Informe um CEP válido.");
    }
    if (![11, 14].includes(digits(documento).length)) {
      throw new InputError("Informe um CPF ou CNPJ válido.");
    }
    if (digits(telefone).length < 10 || digits(telefone).length > 13) {
      throw new InputError("Informe um telefone válido.");
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new InputError("Informe um e-mail válido.");
    }
    if (pagamento && !paymentMethods.has(pagamento)) {
      throw new InputError("Forma de pagamento inválida.");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SECRET_KEY") ||
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Missing Supabase service configuration.");
      return jsonResponse(request, {
        success: false,
        message: "Servidor não configurado.",
      }, 500);
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: product, error: productError } = await supabase
      .from("catalogo_produtos")
      .select("id, nome, preco_unitario")
      .eq("id", produtoId)
      .eq("ativo", true)
      .maybeSingle();

    if (productError) {
      console.error("Product lookup failed:", productError);
      return jsonResponse(request, {
        success: false,
        message: "Não foi possível validar o produto.",
      }, 500);
    }
    if (!product) {
      throw new InputError(
        "Produto indisponível. Atualize a página e tente novamente.",
      );
    }

    const unitPriceCents = Math.round(Number(product.preco_unitario) * 100);
    const totalCents = unitPriceCents * quantidade;
    if (!Number.isSafeInteger(totalCents)) {
      throw new Error("Quantidade inválida.");
    }
    const codigo = `AGT-${
      new Date().toISOString().slice(2, 10).replaceAll("-", "")
    }-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const eventId = typeof payload.meta_event_id === "string" &&
        /^[A-Za-z0-9_.:-]{1,100}$/.test(payload.meta_event_id)
      ? payload.meta_event_id
      : `lead_${crypto.randomUUID()}`;

    order = {
      codigo,
      produto_id: product.id,
      produto_nome: product.nome,
      preco_unitario: (unitPriceCents / 100).toFixed(2),
      quantidade,
      total: (totalCents / 100).toFixed(2),
      nome,
      telefone,
      documento,
      email,
      cep,
      estado,
      cidade,
      bairro,
      endereco,
      numero,
      complemento,
      pagamento,
      observacoes,
      status: "novo",
    };

    const { error: insertError } = await supabase.from("pedidos").insert(order);
    if (insertError) {
      console.error("Order insert failed:", insertError);
      return jsonResponse(request, {
        success: false,
        message: "Não foi possível salvar o pedido.",
      }, 500);
    }

    const metaData = {
      ...order,
      meta_event_id: eventId,
      event_source_url: payload.event_source_url,
      fbp: payload.fbp,
      fbc: payload.fbc,
    };
    try {
      await sendMetaLead(request, metaData);
    } catch (error) {
      console.error("Meta Conversions API request failed:", error);
    }

    return jsonResponse(request, {
      success: true,
      codigo,
      event_id: eventId,
      total: Number(order.total),
      produto_id: product.id,
      produto_nome: product.nome,
    });
  } catch (error) {
    if (error instanceof InputError) {
      return jsonResponse(
        request,
        { success: false, message: error.message },
        422,
      );
    }
    console.error("Order processing failed:", error);
    return jsonResponse(request, {
      success: false,
      message: "Não foi possível processar o pedido.",
    }, 500);
  }
});

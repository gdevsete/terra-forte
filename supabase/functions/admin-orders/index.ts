import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { corsResponse, jsonResponse } from "../_shared/http.ts";

const allowedStatuses = new Set([
  "novo",
  "em_contato",
  "confirmado",
  "enviado",
  "entregue",
  "cancelado",
]);

async function getAdminClient(request: Request) {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ||
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SECRET_KEY") ||
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const adminUserId = Deno.env.get("ADMIN_USER_ID");
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !adminUserId) {
    throw new Error("ADMIN_CONFIGURATION");
  }

  const authorization = request.headers.get("authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);
  if (!tokenMatch) throw new Error("UNAUTHORIZED");

  const authClient = createClient(supabaseUrl, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await authClient.auth.getUser(tokenMatch[1]);
  if (error || !data.user) throw new Error("UNAUTHORIZED");
  if (data.user.id !== adminUserId) throw new Error("FORBIDDEN");

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return adminClient;
}

Deno.serve(async (request: Request) => {
  const preflight = corsResponse(request);
  if (preflight) return preflight;
  if (!["GET", "PATCH"].includes(request.method)) {
    return jsonResponse(request, {
      success: false,
      message: "Método inválido.",
    }, 405);
  }

  let supabase: SupabaseClient;
  try {
    supabase = await getAdminClient(request);
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return jsonResponse(request, {
        success: false,
        message: "Sessão inválida ou expirada.",
      }, 401);
    }
    if (error instanceof Error && error.message === "FORBIDDEN") {
      return jsonResponse(request, {
        success: false,
        message: "Usuário sem permissão administrativa.",
      }, 403);
    }
    console.error("Admin endpoint configuration is incomplete.");
    return jsonResponse(request, {
      success: false,
      message: "Servidor administrativo não configurado.",
    }, 500);
  }

  if (request.method === "GET") {
    const { data, error } = await supabase
      .from("pedidos")
      .select("*")
      .order("criado_em", { ascending: false })
      .limit(1000);
    if (error) {
      console.error("Order listing failed:", error);
      return jsonResponse(request, {
        success: false,
        message: "Não foi possível carregar os pedidos.",
      }, 500);
    }
    return jsonResponse(request, { success: true, pedidos: data });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error();
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(request, {
      success: false,
      message: "Dados inválidos.",
    }, 400);
  }

  const id = Number(body.id);
  const status = body.status;
  if (
    !Number.isSafeInteger(id) || id < 1 || typeof status !== "string" ||
    !allowedStatuses.has(status)
  ) {
    return jsonResponse(request, {
      success: false,
      message: "Dados inválidos.",
    }, 422);
  }

  const { data, error } = await supabase
    .from("pedidos")
    .update({ status })
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Order status update failed:", error);
    return jsonResponse(request, {
      success: false,
      message: "Não foi possível alterar o status.",
    }, 500);
  }
  if (!data) {
    return jsonResponse(request, {
      success: false,
      message: "Pedido não encontrado.",
    }, 404);
  }
  return jsonResponse(request, { success: true });
});

<?php
require_once __DIR__.'/config.php';
require_once __DIR__.'/meta-capi.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_response(['success'=>false,'message'=>'Método inválido.'],405);
$data=json_decode(file_get_contents('php://input'),true);
if (!is_array($data)) json_response(['success'=>false,'message'=>'Dados inválidos.'],400);
$required=['nome','telefone','documento','cep','estado','cidade','bairro','endereco','numero','quantidade','produto_id','produto_nome'];
foreach($required as $field) if (clean($data[$field])==='') json_response(['success'=>false,'message'=>"Preencha o campo: $field"],422);
$codigo='AGT-'.date('ymd').'-'.strtoupper(substr(bin2hex(random_bytes(3)),0,6));
$sql="INSERT INTO pedidos
(codigo,produto_id,produto_nome,preco_unitario,quantidade,total,nome,telefone,documento,email,cep,estado,cidade,bairro,endereco,numero,complemento,pagamento,observacoes,status)
VALUES (:codigo,:produto_id,:produto_nome,:preco_unitario,:quantidade,:total,:nome,:telefone,:documento,:email,:cep,:estado,:cidade,:bairro,:endereco,:numero,:complemento,:pagamento,:observacoes,'novo')";
$stmt=db()->prepare($sql);
$stmt->execute([
':codigo'=>$codigo, ':produto_id'=>clean($data['produto_id']), ':produto_nome'=>clean($data['produto_nome']),
':preco_unitario'=>(float)$data['preco_unitario'], ':quantidade'=>(int)$data['quantidade'], ':total'=>(float)$data['total'],
':nome'=>clean($data['nome']), ':telefone'=>clean($data['telefone']), ':documento'=>clean($data['documento']),
':email'=>clean($data['email']), ':cep'=>clean($data['cep']), ':estado'=>clean($data['estado']),
':cidade'=>clean($data['cidade']), ':bairro'=>clean($data['bairro']), ':endereco'=>clean($data['endereco']),
':numero'=>clean($data['numero']), ':complemento'=>clean($data['complemento']), ':pagamento'=>clean($data['pagamento']),
':observacoes'=>clean($data['observacoes'])
]);
try {
    $metaData = $data;
    $metaData['codigo'] = $codigo;
    meta_capi_send_lead($metaData);
} catch (Throwable $e) {
    // Falha de rastreamento não deve bloquear o pedido.
}
json_response(['success'=>true,'codigo'=>$codigo,'event_id'=>clean($data['meta_event_id'] ?? '')]);
?>
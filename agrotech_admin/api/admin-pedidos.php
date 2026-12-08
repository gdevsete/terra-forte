<?php
require_once __DIR__.'/config.php';
require_admin();
if($_SERVER['REQUEST_METHOD']==='GET'){
 $rows=db()->query("SELECT * FROM pedidos ORDER BY criado_em DESC")->fetchAll();
 json_response(['success'=>true,'pedidos'=>$rows]);
}
if($_SERVER['REQUEST_METHOD']==='PATCH'){
 $data=json_decode(file_get_contents('php://input'),true) ?: [];
 $id=(int)($data['id']??0); $status=clean($data['status']);
 $allowed=['novo','em_contato','confirmado','enviado','entregue','cancelado'];
 if(!$id || !in_array($status,$allowed,true)) json_response(['success'=>false,'message'=>'Dados inválidos.'],422);
 $s=db()->prepare("UPDATE pedidos SET status=:status WHERE id=:id"); $s->execute([':status'=>$status,':id'=>$id]);
 json_response(['success'=>true]);
}
json_response(['success'=>false,'message'=>'Método inválido.'],405);
?>
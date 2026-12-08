<?php
require_once __DIR__.'/config.php';
session_start();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_response(['success'=>false],405);
$data=json_decode(file_get_contents('php://input'),true) ?: [];
$user=clean($data['usuario']); $pass=(string)($data['senha']??'');
if($user===ADMIN_USER && password_verify($pass, ADMIN_PASSWORD_HASH)){
 $_SESSION['admin_authenticated']=true; $_SESSION['admin_user']=$user;
 json_response(['success'=>true]);
}
json_response(['success'=>false,'message'=>'Usuário ou senha inválidos.'],401);
?>
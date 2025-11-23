<?php
$data = json_decode(file_get_contents("php://input"), true);
$score = isset($data['score']) ? $data['score'] : 0;

$file = 'scores.txt';
file_put_contents($file, $score . "\n", FILE_APPEND);
?>

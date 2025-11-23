<?php
header('Content-Type: application/json');

$words = [
  ["word" => "endless", "type" => "adjective", "definition" => "Having no end or limit"],
  ["word" => "quarrel", "type" => "noun", "definition" => "An angry argument or disagreement"],
  ["word" => "couch", "type" => "noun", "definition" => "A piece of furniture for seating"],
  ["word" => "subject", "type" => "noun", "definition" => "A person or thing that is being discussed"],
  ["word" => "lame", "type" => "adjective", "definition" => "Weak or feeble, especially in an unconvincing way"],
  ["word" => "to marvel", "type" => "verb", "definition" => "To be filled with wonder or astonishment"],
  ["word" => "trivia", "type" => "noun", "definition" => "Details or information that are not important"],
  ["word" => "to stray", "type" => "verb", "definition" => "To wander away from the correct path or direction"],
  ["word" => "to show off", "type" => "verb", "definition" => "To display proudly or boast"],
  ["word" => "to alliterate", "type" => "verb", "definition" => "A person who can't read or write"]
];

echo json_encode($words);

<?php

require_once $_SERVER['DOCUMENT_ROOT']."/server/Models/ValidUser.php";
require_once $_SERVER['DOCUMENT_ROOT']."/../config.ini";

class GoogleRecaptcha
{
    private $secret = "";
    private $response = "";

    private $min_score = .6;

    function __construct()
    {
        $config = parse_ini_file('config.ini');

        $this->secret = $config["recaptcha_secret"];
    }

    public function SetResponse($response)
    {
        $this->response = $response;
    }

    public function CheckIfUserIsValid()
    {
        $user = new ValidUser;
        if($this->response=="")
        {
            return $user;
        }
        else
        {
            $data = array(
                "secret" => $this->secret,
                "response" => $this->response
            );
            
            $dataToPost = http_build_query($data);
            
            $options = array(
                "http"=>array(
                    "method"=>"POST",
                    "content"=> $dataToPost
                )
            );
            
            $context = stream_context_create($options);
            $response = file_get_contents('https://www.google.com/recaptcha/api/siteverify', false, $context);
            $userCheck = json_decode($response);

            
            $userScore = floatval($userCheck->score);
            if(!$userCheck->success)
            {
                $user->isValid = false;
            }
            else
            {
                $user->isValid = $userCheck->success==true && $userScore>$this->min_score;
                $user->timeChecked = $userCheck->challenge_ts;
            }
            return $user;
        }
    }

}

?>
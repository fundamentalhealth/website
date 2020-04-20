<?php
    include $_SERVER['DOCUMENT_ROOT']."/server/DAL/EmailRepository.php";
    require_once $_SERVER['DOCUMENT_ROOT']."/server/Vendors/ReCaptcha/autoload.php";

    $siteKey = '6LdjVc4UAAAAAINxMfGPX6uXy5bhcDMQrRR3Q-9N';
    $secret = '6LdjVc4UAAAAAKKfSrGnQ0aILMqbov8j77ASudFJ';

    // Effectively we're providing an API endpoint here that will accept the token, verify it, and return the action / score to the page
    // In production, always sanitize and validate the input you retrieve from the request.
    $recaptcha = new \ReCaptcha\ReCaptcha($secret);
    $resp = $recaptcha->setExpectedHostname($_SERVER['SERVER_NAME'])
                    ->setExpectedAction($_GET['action'])
                    ->setScoreThreshold(0.5)
                    ->verify($_GET['token'], $_SERVER['REMOTE_ADDR']);
    header('Content-type:application/json');
    echo json_encode($resp->toArray());

        echo("TEST");

    if($_SERVER['REQUEST_METHOD'] == 'POST')
    {




        $repo = new EmailRepository();
        $data = new Email();
        $data->FirstName = $_POST["firstName"];
        $data->LastName = $_POST["lastName"];
        $data->EmailAddress = $_POST["emailAddress"];
        $data->Subject = $_POST["subject"];
        $data->Body = $_POST["body"];
        $data->TimeSent = new DateTime();
        $repo->storeEmail($data);
    }
?>
<?php
    include $_SERVER['DOCUMENT_ROOT']."/server/DAL/EmailRepository.php";
    require_once $_SERVER['DOCUMENT_ROOT']."/server/services/GoogleRecaptcha.php";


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

        //store email
        $saved = $repo->storeEmail($data)==true ? "Yes" : "No";
        $message = <<<EOT
            A message has been sent from FundaMentalHealthMI.com
            First name: $data->FirstName 
            Last name: $data->LastName
            Email: $data->EmailAddress
            Subject: $data->Subject
            Message: $data->Body
            Saved: $saved
        EOT;

        $recpatcha = new GoogleRecaptcha;

        $recpatcha->SetResponse($_POST["g-recaptcha-response"]);

        $userValidity = $recpatcha->CheckIfUserIsValid();


        var_dump($userValidity);

        if($userValidity->isValid)
        {
            mail("contact@marisa-pac.com", "New message from FundaMentalHealthMI.com", $message);
        }
    }
?>
<?php
    include $_SERVER['DOCUMENT_ROOT']."/server/DAL/EmailRepository.php";

    //if(!empty($_POST["email"]))
    //{
        $repo = new EmailRepository();
        $data = new Email();
        $data->firstName = "Matt";
        $data->lastName = "claysen";
        $data->TimeSent = new DateTime();
        $repo->storeEmail($data);
    //}

?>
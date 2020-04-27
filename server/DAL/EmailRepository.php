<?php

    require_once $_SERVER['DOCUMENT_ROOT']."/server/Models/Email.php";

    class EmailRepository
    {
        private const USERNAME = "dbu31317";
        private const PASSWORD = "JfuX7C%fNJq18fX#r";
        private const HOST = "db5000267119.hosting-data.io";
        private const PORT = 3306;
        private const DATABASE = "dbs260678";

        public function storeEmail(Email $email)
        {
            echo($this->DATABASE);
            $host_name = 'db5000267119.hosting-data.io';
            $database = 'dbs260678';
            $user_name = 'dbu31317';
            $password = 'JfuX7C%fNJq18fX#r';
            $c = mysqli_connect($host_name, $user_name, $password, $database);
          
            if (mysqli_connect_errno()) {
              die('<p>Failed to connect to MySQL: '.mysqli_connect_error().'</p>');
            } else {
              echo '<p>Connection to MySQL server successfully established.</p >';
            }
            
            $stmt = $c->prepare("INSERT INTO Emails (FirstName, LastName, EmailAddress, Subject, Body, TimeSent) VALUES (?,?,?,?,?,?)");
            
            $stmt->bind_param("ssssss", $email->FirstName, $email->LastName, $email->EmailAddress, $email->Subject, $email->Body, $email->TimeSent->format("Y-m-d H:i:s"));
            
            $stmt->execute();
            printf("%d Row inserted.\n", $stmt->affected_rows);
            print_r(printf($stmt->error_list));
            $stmt->close();
            $c->close();
            return true;
        }
    }

?>
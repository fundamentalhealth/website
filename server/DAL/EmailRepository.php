<?php
    require_once $_SERVER['DOCUMENT_ROOT']."/server/Models/Email.php";
    require_once $_SERVER['DOCUMENT_ROOT']."/../config.ini";

    class EmailRepository
    {
      
      private $dbPassword;
      private $dbServer;
      private $dbName;
      private $dbUser; 

      private function updateCredentials()
      {
        $config = parse_ini_file('config.ini');

        $this->dbPassword = $config["db_password"];
        $this->dbName = $config["db_server"];
        $this->dbServer = $config["db_name"];
        $this->dbUser = $config["db_user"];
      }

      public function storeEmail(Email $email)
      {
          $this->updateCredentials();

          $c = mysqli_connect($this->dbServer, $this->dbUser, $this->dbPassword, $this->dbName);
        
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
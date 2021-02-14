<?php
    require_once $_SERVER['DOCUMENT_ROOT']."/server/Models/Email.php";
    class EmailRepository
    {
      private $dbPassword;
      private $dbServer;
      private $dbName;
      private $dbUser; 

      private function updateCredentials()
      {
        $config = parse_ini_file($_SERVER['DOCUMENT_ROOT']."/../config.ini", true);
        $this->dbPassword = $config["prod_database"]["db_password"];
        $this->dbName = $config["prod_database"]["db_name"];
        $this->dbServer = $config["prod_database"]["db_server"];
        $this->dbUser = $config["prod_database"]["db_user"];
      }

      public function storeEmail(Email $email)
      {

          $this->updateCredentials();

          $c = mysqli_connect($this->dbServer, $this->dbUser, $this->dbPassword, $this->dbName);
        
          if (mysqli_connect_errno()) {
            return false;
          } 
          
          $stmt = $c->prepare("INSERT INTO Emails (FirstName, LastName, EmailAddress, Subject, Body, TimeSent) VALUES (?,?,?,?,?,?)");
          
          $stmt->bind_param("ssssss", $email->FirstName, $email->LastName, $email->EmailAddress, $email->Subject, $email->Body, $email->TimeSent->format("Y-m-d H:i:s"));
          
          $stmt->execute();

          $stmt->close();
          $c->close();
          return true;
      }
    }
?>
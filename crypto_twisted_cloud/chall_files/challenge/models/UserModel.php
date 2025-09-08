<?php
class UserModel extends Model
{
    public $username;

    public function __construct($username) {
        parent::__construct();
        $this->username = $username;
    }

    public function check_creds($username, $pwd) {
        $user = $this->database->query('SELECT * FROM users WHERE username = ? AND password = ?', [
            's' => [$username, $pwd]
        ]);
        return $user->fetch_all(MYSQLI_ASSOC) ?? [];
    }

    public function fetch_user_files()
    {
        $files = $this->database->query('SELECT file_name FROM files WHERE owner = ?', [
            's' => [$this->username]
        ]);
        return $files->fetch_all(MYSQLI_ASSOC) ?? [];
    }

    public function create($username, $pwd, $email) {
        $res = $this->database->query('INSERT INTO users(username, password, email) VALUES(?, ?, ?)', [
            's' => [$username, $pwd, $email]
        ]);
    }

    public function username_already_exists() {
        $username = $this->username;

        $users = $this->database->query('SELECT * FROM users WHERE username = ?', [
            's' => [$this->username]
        ]);
        
        if (count($users->fetch_all(MYSQLI_ASSOC)) == 0) {
            return false;
        }
        return true;
    }
}
?>
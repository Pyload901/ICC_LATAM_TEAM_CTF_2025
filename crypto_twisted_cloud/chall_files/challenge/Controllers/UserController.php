<?php
    class UserController
    {
        public function login($router)
        {
            return $router->view('login');
        }

        public function register($router)
        {
            return $router->view('register');
        }
        
        public function show($router)
        {
            return $router->view('show');
        }

        public function register_user($router)
        {
            $username = $_POST['username'];
            $pwd = $_POST['password'];
            $email = $_POST['email'];

            if (empty($username) || empty($pwd) || empty($email)) {
                header('Location: ./register?error='.urlencode('All fields are mandatory.'));
                exit;
            }

            $user = new UserModel($username);

            if ($user->username_already_exists()) {
                header('Location: ./register?error='.urlencode('This username already exists.'));
                exit;
            }

            if (strlen($pwd) < 8) {
                header('Location: ./register?error='.urlencode('Password must be at least 8 characters long.'));
                exit;
            }

            $user->create($username, $pwd, $email);
            self::set_default_avatar($username);

            $_SESSION['success'] = "The user was successfully registered!";

            header('Location: ./');
        }

        public function login_user($router)
        {
            if (isset($_POST['username']) && isset($_POST['password'])) {
                $username = $_POST['username'];
                $pwd = $_POST['password'];
                $user = new UserModel($username);
                if ($user->check_creds($username, $pwd)) {
                    $_SESSION['username'] = $username;
                    $_SESSION['success'] = 'Welcome, ' . $username . "!";
                    header('Location: ./');
                } else {
                    $error = 'Invalid username or password!';
                    header('Location: ./login?error='.$error);
                }
            } else {
                $error = 'Invalid username or password!';
                header('Location: ./login?error='.$error);
            }
        }

        public function set_default_avatar($username) {
            $files = scandir($_SERVER['DOCUMENT_ROOT']."/uploads");
            foreach ($files as $file) {
                if (strpos($file, "avatar_") !== false) {
                    $f = new FileModel($file);
                    $f->store_in_db($file, $username);
                }
            }
        }
    }
?>
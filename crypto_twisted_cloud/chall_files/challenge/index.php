<?php
    session_start();
    spl_autoload_register(function ($name){
        if (preg_match('/Controller$/', $name))
        {
            $name = "Controllers/${name}";
        }
        if (preg_match('/Model$/', $name))
        {
            $name = "models/${name}";
        }
        include_once "${name}.php";
    });

    function create_default_avatar() {
        $avatar = __DIR__ . '/uploads/avatar.jpg';
        $newname = __DIR__ .'/uploads/avatar_' . mt_rand() . ".jpg";
        if (!file_put_contents($newname, file_get_contents($avatar))) {
            die('Something went wrong during initialiation!'); 
        }
    }

    function initialize_admin_user() {
        $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $l = strlen($characters);
        $admin_pwd = "";
        
        for ($i = 0; $i < 10; $i++) {
            $admin_pwd .= $characters[mt_rand() % $l];
        }
        
        $admin_username = 'HTBAdministrator';
        $admin_email = 'admin@htb.eu';
        $admin = new UserModel($admin_username);
        $admin->create($admin_username, $admin_pwd, $admin_email);
    }
    
    $database = new Database('127.0.0.1', 'htbuser', 'secure_password', 'file_db');
    $database->connect();
    
    if (empty($_SESSION['init'])) {
        mt_srand(mt_rand(0, 0x13333337));
        initialize_admin_user();
        create_default_avatar();
        $_SESSION['init'] = true;
    }

    $router = new Router();
    $router->new('GET', '/', 'HomeController@index');
    $router->new('POST', '/store', 'FileController@store');
    $router->new('GET', '/show', 'UserController@show');
    $router->new('GET', '/login', 'UserController@login');
    $router->new('GET', '/register', 'UserController@register');
    $router->new('POST', '/login-user', 'UserController@login_user');
    $router->new('POST', '/register-user', 'UserController@register_user');

    die($router->match());
?>
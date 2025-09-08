<?php
    class HomeController
    {
        public function index($router)
        {
            return $router->view('index');
        }
    }
?>
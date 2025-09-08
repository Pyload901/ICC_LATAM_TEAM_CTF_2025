<?php
    class FileController
    {
        public function store($router)
        {
            if (!isset($_SESSION['username'])) {
                header('Location: ./login?error='.urlencode("You must be logged in first."));
                exit();
            }
            
            if (!self::isValidImage($_FILES))
            {
                $error = 'Only images are supported.';
                header('Location: ./?error='.urlencode($error));
                exit();
            }
            
            $info = pathinfo($_FILES['userFile']['name']);
            $ext = $info['extension'];
            $target = $_SERVER['DOCUMENT_ROOT'] . "/uploads/"."file_".mt_rand().".".$ext;
            $file = new ImageModel(new FileModel($target));

            if ($file->file->saveFile($_FILES['userFile']['tmp_name'], $_SESSION['username'])) {
                $_SESSION['success'] = 'Your file was successfully stored!';
            } else {
                $_SESSION['error'] = 'There was an error uploading your file.';
            }

            header('Location: ./');
        }

        public function isValidImage($image)
        {
            $image_name = $image['userFile']['name'];
            $image_size = $image['userFile']['size'];
            $image_temp = $image['userFile']['tmp_name'];
            $image_type = $image['userFile']['type'];
            
            if(empty($image_name)) {
                return false;
            }
            
            $finfo = new finfo(FILEINFO_MIME_TYPE);
            $file_type = $finfo->file($image_temp);
            
            $allowed_image_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
            if(!in_array($file_type, $allowed_image_types) ){
                return false;
            }

            return true;
        }
    }
?>
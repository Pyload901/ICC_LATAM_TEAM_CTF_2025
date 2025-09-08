<?php
class FileModel extends Model
{
    private $file_name;

    public function __construct($file_name)
    {
        $this->file_name = $file_name;
        parent::__construct();
    }

    public function exists()
    {
        return file_exists($this->file_name);
    }

    public function getContents()
    {
        return file_get_contents($this->file_name);
    }

    public function getFileName()
    {
        return $this->file_name;
    }

    public function saveFile($old_file, $username)
    {
        $file_name = $this->getFileName() . ".png";
        
        self::store_in_db($file_name, $username);
        
        if (file_put_contents($file_name, file_get_contents($old_file))) {
            return true;
        }

        return false;
    }

    public function store_in_db($file_name, $username) {
        $this->database->query('INSERT INTO files(file_name, owner) VALUES(?,?)', [
            's' => [$file_name, $username]
        ]);
    }
}
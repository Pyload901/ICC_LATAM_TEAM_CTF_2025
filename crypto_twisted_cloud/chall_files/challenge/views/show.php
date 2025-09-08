<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Twisted Cloud | My Files</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="styles.css" rel="stylesheet">
</head>
<body class="cloud-drive-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
            <a class="navbar-brand fw-bold" href="index.php">Twisted Cloud</a>
            <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link" href="/login">Login</a></li>
                <li class="nav-item"><a class="nav-link" href="/register">Register</a></li>
                <?php
                    if (isset($_SESSION['username'])) {
                        echo "<li class='nav-item'><a class='nav-link' href='/show'>View Files</a></li>";
                    }
                ?>
            </ul>
        </div>
    </nav>
    <div class="container mt-5">
        <div class="p-4 bg-white shadow rounded">
            <h1 class="text-primary fw-bold">My Files</h1>
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>File Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    $user = new UserModel($_SESSION['username']);
                    $files = $user->fetch_user_files();
                    foreach ($files as $index => $file):
                        $filename = $file['file_name'];
                        $path = "uploads/".$filename;
                    ?>
                    <tr>
                        <td><?= $index + 1 ?></td>
                        <td><?= $filename ?></td>
                        <td>
                            <a href="<?= $path ?>" class="btn btn-sm btn-success"><?= $filename ?></a>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
            <?php
                if ($_SESSION['username'] == 'HTBAdministrator') {
                    $secret = file_get_contents("/flag.txt");
                    echo "<p>Here is also a special gift for you: ${secret}</p>";
                }
            ?>
        </div>
    </div>
</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Twisted Cloud | Home</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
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
    <div class="container text-center mt-5">
        <div class="p-5 bg-white shadow rounded">
            <?php
                if (isset($_SESSION['success'])) {
                    echo "<h3 class='text-center text-success'>" . $_SESSION['success'] . "</h3>";
                    unset($_SESSION['success']);
                }
                if (isset($_SESSION['error'])) {
                    echo "<h3 class='text-center text-danger'>" . $_SESSION['error'] . "</h3>";
                    unset($_SESSION['error']);
                }
            ?>
            <h1 class="text-primary fw-bold">Welcome to Twisted Cloud!</h1>
            <p>Securely upload and manage your files in the cloud.</p>
        </div>
    </div>
</body>
</html>
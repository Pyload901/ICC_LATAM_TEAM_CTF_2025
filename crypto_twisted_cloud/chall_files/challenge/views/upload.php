<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Twisted Cloud | Upload</title>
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
    <div class="container d-flex justify-content-center align-items-center vh-100">
        <div class="card p-4 shadow-sm w-50">
            <h1 class="text-center text-primary">Upload your file</h1>
            <form method="POST" action="/store" enctype="multipart/form-data">
                <div class="mb-3">
                    <label for="file" class="form-label">Select image to upload:</label>
                    <input type="file" class="form-control" id="userFile" name="userFile" required>
                </div>
                <button type="submit" name="submit" class="btn btn-primary w-100">Upload</button>
            </form>
        </div>
    </div>
</body>
</html>
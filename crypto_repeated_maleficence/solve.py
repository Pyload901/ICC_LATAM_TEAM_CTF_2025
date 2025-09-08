def isPrintable(string):
    for c in string:
        if not (32 <= ord(c) <= 126):
            return False
    return True

with open("/home/pyload/ctf/tokio/crypto_repeated_maleficence/encrypted.txt", "r") as f:
    enc = bytes.fromhex(f.read().strip())
    print(len(enc))

    real_text = ['H','T','B','{']
    key_length = 5
    key = [0]*key_length

    for i in range(len(real_text)):
        key[i] = ord(real_text[i]) ^ enc[i]
    for i in range(255):
        key[4] = i
        flag = ""
        for j in range(len(enc)):
            flag += chr(enc[j] ^ key[j % key_length])
        if isPrintable(flag):
            print("Key: ", bytes(key))
            print("Flag: ", flag)
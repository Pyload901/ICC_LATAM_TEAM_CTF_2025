from Crypto.Cipher import AES

key1 = bytes.fromhex("f2e7bfd753c64b2697f96987e68428e8")
key2 = bytes.fromhex("dcf99026922733672408c64551c73a33")
key3 = bytes.fromhex("ee31ced8107040a0d953cf57327973d5")

ctx = bytes.fromhex(
    "8cebc865434846a69805e8422f3f809fa8c9b37d281ad83eaaba1a2be98fb76c"
)

# Perform the decryption chain
def decrypt_chain(ctx: bytes, keys: list) -> bytes:
    for key in keys:
        cipher = AES.new(key, AES.MODE_ECB)
        ctx = cipher.decrypt(ctx)
    return ctx

# Decrypt order: first_key -> second_key -> third_key
final = decrypt_chain(ctx, [key3, key2, key1])

if final[:3] == b"HTB":
    print(final.decode(errors='ignore'))
else:
    print("Fail")
    print("Output:", final.hex())
    print("First 3 bytes:", final[:3])

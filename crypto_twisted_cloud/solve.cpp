#include <stdio.h>
#include <random>

std::string buildPassword(uint32_t seed, std::mt19937 &mt) {
    std::string password;
    const std::string chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (int i = 0; i < 10; ++i) {
        password += chars[(mt()>>1) % 62];
    }
    return password;
}
int main () {
    uint32_t MAX = 0x13333337U;
    uint32_t target = 140204749U;
    for (int i = 0; i <= MAX; i++) {
        std::mt19937 mt(i);
        std::string password = buildPassword(i, mt);

        uint32_t generated;
        generated = mt()>>1;

        if (generated == target) {
            printf("Found seed: %u, Password: %s\n", i, password.c_str());
            break;
        }
    }
    return 0;
}
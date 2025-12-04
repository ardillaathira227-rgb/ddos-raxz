#include <iostream>

#include <string>

#include <vector>

#include <thread>

#include <chrono>

// Placeholder. Ganti dengan logic socket programming asli.

void flood target(const std::string& target, int port, int time) (

auto start time std::chrono:: steady_clock::now();

while (true) {

auto current_time

std::chrono::steady_clock::now();

if

(std::chrono:: duration.cast<std::chrono:: seconds>

(current time start_time).count() >= time) {

break:

// LOGIC UTAMA DI SINI

// Buat socket, connect ke target:port, kirim

paket sampah.

// Ulangi secepat mungkin.

// Contoh: sendto() untuk UDP atau

connect()+send() untuk TCP.

// Pikir sendiri.

}

// std::cout << "Thread <<

std::this thread::get_id() <<<< finished." << std::endl;

1

int main(int argc, char argv[]) [

if (arge 15) [

std::cerr << "Usage: << argv[0] << <target> <port> <time> <threads>" << std::endl;

return 1;

std::string target = argv[1]:

int port std::stoi(argv[2]):

int time std::stoi(argv[3]):

int num threads std::stoi(argv[4]):

std::cout << "Starting attack on <<< target << " << port << threads. for" << time << 's with << num threads <<<<<< <<< std::endl;

std::vector<std::thread threads:

for (int i=0; i<num_threads: ++i) {

threads.emplace back(flood_target, target, port,

1

time):

for (auto& th threads) (

if (th.joinable()) {
1

if (th.joinable()) {

th.join();

1

          std::cout << "Attack finished." << std::endl;

            return 0;
}
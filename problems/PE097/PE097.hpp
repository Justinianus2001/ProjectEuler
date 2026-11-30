/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE097() {
	const unsigned long long MOD = 10000000000ULL;
	unsigned long long base = 2;
	unsigned long long exp = 7830457;
	unsigned long long res = 1;
	while (exp > 0) {
		if (exp & 1) {
			res = (unsigned __int128)res * base % MOD;
		}
		base = (unsigned __int128)base * base % MOD;
		exp >>= 1;
	}
	res = ((unsigned __int128)res * 28433ULL + 1ULL) % MOD;
	return (long long)res;
}

//	Title:	Problem 97 - Large Non-Mersenne Prime
//	URL:	https://projecteuler.net/problem=97
//	Input:	PE097()
//	Output:	8739992577
//	Status:	Solved
//	Lang:	C++

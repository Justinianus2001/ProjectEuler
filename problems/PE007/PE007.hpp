/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE007(int num) {
	int res = 0;
	function<bool(int)> isPrime = [] (int val) {
		for (int i = 2; i * i <= val; i += 1 + (i != 2)) {
			if (!(val % i)) {
				return false;
			}
		}
		return val > 1;
	};
	for (int i = 2; num > 0; i += 1 + (i != 2)) {
		if (isPrime(i)) {
			num --;
			res = i;
		}
	}
	return res;
}

//	Title:	Problem 7 - 10001st Prime
//	URL:	https://projecteuler.net/problem=7
//	Input:	PE007(10001)
//	Output:	104743
//	Status:	Solved
//	Lang:	C++

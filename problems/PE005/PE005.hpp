/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE005(int num) {
	int res = 1;
	for (int i = 2; i <= num; i ++) {
		res = res / __gcd(res, i) * i;
	}
	return res;
}

//	Title:	Problem 5 - Smallest Multiple
//	URL:	https://projecteuler.net/problem=5
//	Input:	PE005(20)
//	Output:	232792560
//	Status:	Solved
//	Lang:	C++

/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE002(int num) {
	int res = 0;
	for (int a = 1, b = 2; b <= num; tie(a, b) = make_pair(b, a + b)) {
		res += b * !(b % 2);
	}
	return res;
}

//	Title:	Problem 2 - Even Fibonacci Numbers
//	URL:	https://projecteuler.net/problem=2
//	Input:	PE002(4000000)
//	Output:	4613732
//	Status:	Solved
//	Lang:	C++

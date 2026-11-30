/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE001(int num) {
	int res = 0;
	for (int i = 1; i < num; i ++) {
		if (!(i % 3) || !(i % 5)) {
			res += i;
		}
	}
	return res;
}

//	Title:	Problem 1 - Multiples of 3 and 5
//	URL:	https://projecteuler.net/problem=1
//	Input:	PE001(1000)
//	Output:	233168
//	Status:	Solved
//	Lang:	C++

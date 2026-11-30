/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE006(int num) {
	int res = 0, sum = 0;
	for (int i = 1; i <= num; i ++) {
		res += i * i;
		sum += i;
	}
	res = sum * sum - res;
	return res;
}

//	Title:	Problem 6 - Sum Square Difference
//	URL:	https://projecteuler.net/problem=6
//	Input:	PE006(100)
//	Output:	25164150
//	Status:	Solved
//	Lang:	C++

/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE029(int num) {
	unordered_map<double, bool> cnt;
	for (int i = 2; i <= num; i ++) {
		for (int j = 2; j <= num; j ++) {
			cnt[powl(i, j)] = true;
		}
	}
	return cnt.size();
}

//	Title:	Problem 29 - Distinct Powers
//	URL:	https://projecteuler.net/problem=29
//	Input:	PE029(100)
//	Output:	9183
//	Status:	Solved
//	Lang:	C++

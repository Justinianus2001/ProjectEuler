/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE014(int num) {
	int res = 1, mx = 1;
	vector<int> cntChain(num);
	for (int i = 2; i < num; i ++) {
		long long val = i;
		int cnt = 1;
		while (val >= i) {
			val = val & 1 ? val * 3 + 1 : val >> 1;
			cnt ++;
		}
		cntChain[i] = cnt += cntChain[val];
		if (cnt > mx) {
			res = i;
			mx = cnt;
		}
	}
	return res;
}

//	Title:	Problem 14 - Longest Collatz Sequence
//	URL:	https://projecteuler.net/problem=14
//	Input:	PE014(1000000)
//	Output:	837799
//	Status:	Solved
//	Lang:	C++

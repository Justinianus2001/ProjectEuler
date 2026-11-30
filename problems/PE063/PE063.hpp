/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE063() {
	int res = 0;
	for (int i = 1; ; i ++) {
		double mn = pow(10, i - 1), mx = pow(10, i);
		bool haveNew = false;
		for (int j = 1; pow(j, i) < mx; j ++) {
			if (pow(j, i) >= mn) {
				res ++;
				haveNew = true;
			}
		}
		if (!haveNew) {
			break;
		}
	}
	return res;
}

//	Title:	Problem 63 - Powerful Digit Counts
//	URL:	https://projecteuler.net/problem=63
//	Input:	PE063()
//	Output:	49
//	Status:	Solved
//	Lang:	C++

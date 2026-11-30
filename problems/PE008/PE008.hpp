/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE008(string str, int num) {
	long long res = 0;
	int len = str.length();
	for (int i = 0; i + num < len; i ++) {
		long long val = 1;
		for (int j = i; j < i + num; j ++) {
			val *= str[j] - '0';
		}
		res = max(res, val);
	}
	return res;
}

//	Title:	Problem 8 - Largest Product in a Series
//	URL:	https://projecteuler.net/problem=8
//	Input:	PE008(PE008_s, 13)
//	Output:	23514624000
//	Status:	Solved
//	Lang:	C++

/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE052(int num) {
	for (int i = 1; ; i ++) {
		string s = to_string(i);
		sort(begin(s), end(s));
		for (int mul = 2; mul <= num; mul ++) {
			string t = to_string(i * mul);
			sort(begin(t), end(t));
			if (s != t) {
				goto END;
			}
		}
		return i;
		END:;
	}
	return -1;
}

//	Title:	Problem 52 - Permuted Multiples
//	URL:	https://projecteuler.net/problem=52
//	Input:	PE052(6)
//	Output:	142857
//	Status:	Solved
//	Lang:	C++

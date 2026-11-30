/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE030(int num) {
	int res = 0, range = 1;
	function<int(int, int)> sumPow = [] (int num, int exp) {
		int res = 0;
		while (num) {
			res += pow(num % 10, exp);
			num /= 10;
		}
		return res;
	};
	while (range * pow(9, num) >= pow(10, range - 1)) {
		range ++;
	}
	range *= pow(9, num);
	for (int i = 2; i <= range; i ++) {
		if (sumPow(i, num) == i) {
			res += i;
		}
	}
	return res;
}

//	Title:	Problem 30 - Digit Fifth Powers
//	URL:	https://projecteuler.net/problem=30
//	Input:	PE030(5)
//	Output:	443839
//	Status:	Solved
//	Lang:	C++

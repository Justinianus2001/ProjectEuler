/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE021(int num) {
	int res = 0;
	vector<int> d(num);
	function<int(int)> sumDiv = [] (int num) {
		int sum = num > 1;
		for (int i = 2; i * i <= num; i ++) {
			if (!(num % i)) {
				sum += i;
				if (i * i != num) {
					sum += num / i;
				}
			}
		}
		return sum;
	};
	for (int i = 1; i < num; i ++) {
		d[i] = sumDiv(i);
		if (d[i] < i && d[d[i]] == i) {
			res += i + d[i];
		}
	}
	return res;
}

//	Title:	Problem 21 - Amicable Numbers
//	URL:	https://projecteuler.net/problem=21
//	Input:	PE021(10000)
//	Output:	31626
//	Status:	Solved
//	Lang:	C++

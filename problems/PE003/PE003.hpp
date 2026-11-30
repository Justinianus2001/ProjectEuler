/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE003(long long num) {
	int res = 0;
	while (res < num) {
		res += 1 + (res != 2);
		while (!(num % res)) {
			num /= res;
		}
	}
	return res;
}

//	Title:	Problem 3 - Largest Prime Factor
//	URL:	https://projecteuler.net/problem=3
//	Input:	PE003(600851475143)
//	Output:	6857
//	Status:	Solved
//	Lang:	C++

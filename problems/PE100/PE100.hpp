/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE100(long long num) {
	long long blue = 3, all = 4;
	while (all <= num) {
		tie(blue, all) = make_pair(blue * 3 + all * 2 - 2, blue * 4 + all * 3 - 3);
	}
	return blue;
}

//	Title:	Problem 100 - Arranged Probability
//	URL:	https://projecteuler.net/problem=100
//	Input:	PE100(1000000000000)
//	Output:	756872327473
//	Status:	Solved
//	Lang:	C++

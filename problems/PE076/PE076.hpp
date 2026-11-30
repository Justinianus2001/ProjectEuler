/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE076(int num) {
	vector<int> dp(num + 1);
	dp[0] = 1;
	for (int j = 1; j < num; j ++) {
		for (int i = j; i <= num; i ++) {
			dp[i] += dp[i - j];
		}
	}
	return dp[num];
}

//	Title:	Problem 76 - Counting Summations
//	URL:	https://projecteuler.net/problem=76
//	Input:	PE076(100)
//	Output:	190569291
//	Status:	Solved
//	Lang:	C++

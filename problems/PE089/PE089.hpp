/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE089() {
	freopen("problems/PE089/PE089.txt", "r", stdin);
	int res = 0;
	string s;
	vector<pair<string, int>> romanNumeral = {{"M", 1000}, {"CM", 900}, {"D", 500}, {"CD", 400}, {"C", 100}, {"XC", 90}, {"L", 50}, {"XL", 40}, {"X", 10}, {"IX", 9}, {"V", 5}, {"IV", 4}, {"I", 1}};
	function<string(int)> num2Roman = [&] (int num) {
		string res;
		for (pair<string, int> roman: romanNumeral) {
			while (roman.second <= num) {
				num -= roman.second;
				res += roman.first;
			}
		}
		return res;
	};
	function<int(string)> roman2Num = [&] (string str) {
		int res = 0, n = str.length();
		for (int i = 0; i < n; ) {
			for (pair<string, int> roman: romanNumeral) {
				if (i + roman.first.length() <= n && str.substr(i, roman.first.length()) == roman.first) {
					res += roman.second;
					i += roman.first.length();
					break;
				}
			}
		}
		return res;
	};
	while (cin >> s) {
		res += s.length() - num2Roman(roman2Num(s)).length();
	}
	cin.clear();
	return res;
}

//	Title:	Problem 89 - Roman Numerals
//	URL:	https://projecteuler.net/problem=89
//	Input:	PE089()
//	Output:	743
//	Status:	Solved
//	Lang:	C++

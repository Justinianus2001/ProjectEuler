/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

string PE084(int diceSide, int modalStr) {
	mt19937 rng(42);
	const int maxTurn = 1000000;
	const int numCell = 40;
	int cntPop[40] = {};
	const int CC[] = {2, 17, 33};
	const int CH[] = {7, 22, 36};
	const int R[] = {5, 15, 25};
	const int U[] = {12, 12, 28};

	vector<int> chest(16), chance(16);
	iota(chest.begin(), chest.end(), 1);
	iota(chance.begin(), chance.end(), 1);
	shuffle(chest.begin(), chest.end(), rng);
	shuffle(chance.begin(), chance.end(), rng);

	int cur = 0, cntDbl = 0;
	for (int turn = 1; turn <= maxTurn; turn++) {
		int dice1 = (rng() % diceSide) + 1;
		int dice2 = (rng() % diceSide) + 1;
		int next = (cur + dice1 + dice2) % numCell;
		cntDbl = (dice1 == dice2) ? cntDbl + 1 : 0;
		if (cntDbl == 3) {
			next = 10;
			cntDbl = 0;
		}
		for (int type = 0; type < 3; type++) {
			if (next == CC[type]) {
				if (chest.front() == 1) next = 0;
				else if (chest.front() == 2) next = 10;
				rotate(chest.begin(), chest.begin() + 1, chest.end());
			} else if (next == CH[type]) {
				switch (chance.front()) {
					case 1: next = 0; break;
					case 2: next = 10; break;
					case 3: next = 11; break;
					case 4: next = 24; break;
					case 5: next = 39; break;
					case 6: next = R[0]; break;
					case 7:
					case 8: next = R[(type + 1) % 3]; break;
					case 9: next = U[(type + 1) % 3]; break;
					case 10: next = (next + numCell - 3) % numCell; break;
				}
				rotate(chance.begin(), chance.begin() + 1, chance.end());
			}
		}
		if (next == 30) next = 10;
		cntPop[next]++;
		cur = next;
	}

	vector<pair<int, int>> rank;
	for (int cell = 0; cell < numCell; cell++) {
		rank.push_back({cntPop[cell], cell});
	}
	sort(rank.begin(), rank.end(), [](const auto& a, const auto& b) {
		return a.first > b.first;
	});

	string res;
	for (int i = 0; i < modalStr; i++) {
		if (rank[i].second < 10) res += '0';
		res += to_string(rank[i].second);
	}
	return res;
}

//	Title:	Problem 84 - Monopoly Odds
//	URL:	https://projecteuler.net/problem=84
//	Input:	PE084(4, 3)
//	Output:	101524
//	Status:	Solved
//	Lang:	C++

/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE095(int range) {
	vector<int> sumDiv(range + 1, 1);
	sumDiv[0] = sumDiv[1] = 0;
	for (int i = 2; i * 2 <= range; i++) {
		for (int j = i * 2; j <= range; j += i) {
			sumDiv[j] += i;
		}
	}

	vector<bool> visited(range + 1, false);
	int res = -1;
	size_t maxChain = 0;

	for (int num = 2; num <= range; num++) {
		if (visited[num]) continue;
		vector<int> chains = {num};
		visited[num] = true;
		bool valid = true;

		while (true) {
			int nxt = sumDiv[chains.back()];
			if (nxt <= 1 || nxt > range) {
				valid = false;
				break;
			}
			auto it = find(chains.begin(), chains.end(), nxt);
			if (it != chains.end()) {
				chains.erase(chains.begin(), it);
				break;
			}
			if (visited[nxt]) {
				valid = false;
				break;
			}
			visited[nxt] = true;
			chains.push_back(nxt);
		}

		if (valid && chains.size() > maxChain) {
			maxChain = chains.size();
			res = *min_element(chains.begin(), chains.end());
		}
	}
	return res;
}

//	Title:	Problem 95 - Amicable Chains
//	URL:	https://projecteuler.net/problem=95
//	Input:	PE095(1000000)
//	Output:	14316
//	Status:	Solved
//	Lang:	C++

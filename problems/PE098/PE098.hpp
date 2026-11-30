/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE098() {
	ifstream fin("problems/PE098/PE098.txt");
	if (!fin.is_open()) return -1;

	string raw, tok;
	getline(fin, raw);
	vector<string> words;
	stringstream ss(raw);
	while (getline(ss, tok, ',')) {
		if (tok.size() >= 2 && tok.front() == '"' && tok.back() == '"') {
			words.push_back(tok.substr(1, tok.size() - 2));
		}
	}

	unordered_map<string, vector<string>> groups;
	size_t maxLen = 0;
	for (const string& w : words) {
		string key = w;
		sort(key.begin(), key.end());
		groups[key].push_back(w);
	}

	vector<pair<string, string>> pairs;
	for (const auto& kv : groups) {
		const auto& vec = kv.second;
		if (vec.size() < 2) continue;
		for (size_t i = 0; i < vec.size(); i++) {
			for (size_t j = i + 1; j < vec.size(); j++) {
				pairs.push_back({vec[i], vec[j]});
				maxLen = max(maxLen, vec[i].size());
			}
		}
	}

	unordered_map<size_t, vector<string>> squaresByLen;
	unordered_set<string> squareSet;
	long long limit = 1;
	for (size_t i = 0; i < maxLen; i++) limit *= 10;
	for (long long x = 1; x * x < limit; x++) {
		string sq = to_string(x * x);
		squaresByLen[sq.size()].push_back(sq);
		squareSet.insert(sq);
	}

	long long best = 0;
	for (const auto& [w1, w2] : pairs) {
		size_t len = w1.size();
		for (const string& sq : squaresByLen[len]) {
			char charToDigit[26] = {};
			bool digitUsed[10] = {};
			bool ok = true;
			for (size_t i = 0; i < len; i++) {
				int c = w1[i] - 'A';
				int d = sq[i] - '0';
				if (charToDigit[c] == 0) {
					if (digitUsed[d]) { ok = false; break; }
					charToDigit[c] = sq[i];
					digitUsed[d] = true;
				} else if (charToDigit[c] != sq[i]) {
					ok = false;
					break;
				}
			}
			if (!ok) continue;

			string mapped;
			mapped.reserve(len);
			for (char ch : w2) mapped.push_back(charToDigit[ch - 'A']);
			if (mapped[0] != '0' && squareSet.count(mapped)) {
				best = max(best, max(stoll(sq), stoll(mapped)));
			}
		}
	}
	return best;
}

//	Title:	Problem 98 - Anagramic Squares
//	URL:	https://projecteuler.net/problem=98
//	Input:	PE098()
//	Output:	18769
//	Status:	Solved
//	Lang:	C++

# @gwr/inflight

This is a fork of [inflight](https://github.com/isaacs/inflight-DEPRECATED-DO-NOT-USE/tree/v1.0.6) 
repository with memory leak vulnerability fixed.

## Vulnerability and fix

Description of the vulnerability and sample exploit can be found here: https://security.snyk.io/vuln/SNYK-JS-INFLIGHT-6095116. 
Exploit is copied to this repo as `test-leak.js`.

In short, if you call `inflight` with different keys and each key will have around million callbacks assigned to it and 
never call the callback returned by inflight, node process will run out of memory around 400th such key. This is
because in this case, keys are never deleted. Proposed fix is to introduce key queue. If the key is to be added and there
are 100 keys registered already, the first one will be removed. 

This is **not** a solution that will work for each and every use case, and it's not meant to. Inflight library in Jutro 
packages is only utilized through [glob package](https://github.com/isaacs/node-glob/blob/v7.2.3/glob.js). Async 
operations used in conjunction with inflight in this package are lstat and readdir. In non-malicious example, it is hard
to imagine that over 100 of such operations would be executed at **exactly same time**. That's why the proposed solution
should be good for our use case.

This is a live document

Step by step approach:
1. var rule support - done
2. Generate as part of schema functions - done
3. uri rules - this
4. x-gw-requiredForQuote etc. support
5. $ref and definitions support
6. performance

Notes:
x-gw-requiredForQuote etc. 
    May make sense to add a transaction param to the schema functions to filter the validation function messages.
    Also add transaction prop to the SchemaAdapter to apply the relevant required types
Apply rules to definitions 
    Maybe we could have a lazy flag to disable this?
    Definition vars would be different. How do we handle this?
Any way to memoize?
Need to get schema changed by API team to have terms relative to the root of the schema

Check:
can APD result in forbidden AND required? Does that even matter?
What about default being forbidden but a rule making it required?

Possible initial limitation:
Refs aren't processed for rules automatically, you need to process the sub schemas yourself?
Maybe we only process refs for coverage schemas, where the refs are on the top level properties (the only realistic scenario anyway?)

JSON Logic uris are based on everything after the / being within the schema. Isn't this the same as the proposal for var?
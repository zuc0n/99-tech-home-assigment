## Exercise 3: Messy React Code

## 1. Type Safety & Correctness Issues

### Missing Interface Fields
- **Issue**: `WalletBalance` interface is used as if it has a `blockchain` property, but this field is not declared in the interface
- **Impact**: TypeScript compilation errors and runtime undefined behavior
- **Fix**: Add `blockchain` field to the WalletBalance interface

### Improper Type Usage
- **Issue**: `getPriority(blockchain: any)` uses `any` type instead of proper typing
- **Impact**: Loss of type safety and IntelliSense support
- **Fix**: Use string union type or enum for blockchain parameter
- **Example**: `type Blockchain = 'Osmosis' | 'Ethereum' | 'Arbitrum' | 'Zilliqa' | 'Neo'`

### Logic Errors

#### Filter Logic Problems
- **Issue 1**: `lhsPriority` is undefined due to typo (should be `leftPriority` or similar)
- **Issue 2**: Inverted filter logic - returns `true` when `amount > 0` instead of filtering out zero balances
- **Impact**: Incorrect filtering of wallet balances

#### Sorting Logic Problems
- **Issue**: Function returns `undefined` when priorities are equal
- **Impact**: Unstable sorting behavior and potential runtime errors
- **Fix**: Return `0` when priorities are equal for consistent sorting

### Data Access Issues
- **Issue**: `prices[balance.currency]` may be undefined
- **Impact**: Potential runtime errors when accessing price data
- **Fix**: Add null checks or default values

### Dead Code
- **Issue**: `formattedBalances` is computed but never used
- **Impact**: Unnecessary computation affecting performance
- **Fix**: Remove unused variable or implement its intended usage

## 2. React Anti-Patterns

### Unstable Keys
- **Issue**: Using `key={index}` for list items
- **Impact**: Poor performance during re-renders and potential UI bugs during reordering
- **Fix**: Use stable, unique identifiers like `key={balance.currency}` or `key={balance.id}`

### Unused Props
- **Issue**: `children` prop is declared but never used
- **Impact**: Confusing API and potential memory waste
- **Fix**: Remove unused `children` prop from component interface

### Dependency Array Issues
- **Issue**: `sortedBalances` useMemo depends on `prices` but doesn't actually use it
- **Impact**: Unnecessary re-computations when prices change
- **Fix**: Remove `prices` from dependency array or use it in the computation

### Function Definition Location
- **Issue**: Helper functions defined inside component body
- **Impact**: Function recreated on every render, causing unnecessary re-renders
- **Fix**: Move helper functions outside component or wrap in useCallback

### Missing Variables
- **Issue**: `classes` variable is referenced but not defined
- **Impact**: Runtime reference errors
- **Fix**: Define `classes` variable or remove its usage

## 3. Performance & Efficiency Issues

### Repeated Function Calls
- **Issue**: `getPriority` called repeatedly inside sort comparator
- **Impact**: O(n log n) complexity becomes worse due to repeated priority calculations
- **Fix**: Pre-compute priorities once per item and sort by cached values

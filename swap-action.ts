[features]
seeds = false
skip-lint = false

[programs.localnet]
compass_protocol = "COMPASSp7X8xxxxxxxxxxxxxxxxxxxxxxxxxxxxYourID"

[programs.devnet]
compass_protocol = "COMPASSp7X8xxxxxxxxxxxxxxxxxxxxxxxxxxxxYourID"

[registry]
url = "https://api.apr.dev"

[provider]
cluster = "Devnet"
wallet = "~/.config/solana/id.json"

[scripts]
test = "yarn run ts-mocha -p ./tsconfig.json -t 1000000 tests/**/*.ts"

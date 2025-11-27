// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/**
 * @title PromiseVault
 * @dev A simple accountability contract to boost Celo Activity Scores.
 * Users lock funds on a promise. Only they can withdraw when done.
 */
contract PromiseVault {
    // A structure to hold each Promise
    struct Promise {
        uint256 id;
        address owner;
        string description;
        uint256 amount;
        bool isCompleted;
        uint256 timestamp;
    }

    // List of all promises
    Promise[] public promises;

    // Events (Good for "Activity" tracking on explorers)
    event PromiseCreated(uint256 indexed id, address indexed owner, string description, uint256 amount);
    event PromiseCompleted(uint256 indexed id, address indexed owner);

    // Create a Promise by locking CELO
    function createPromise(string memory _description) public payable {
        require(msg.value > 0, "You must stake some CELO to make a promise!");

        promises.push(Promise({
            id: promises.length,
            owner: msg.sender,
            description: _description,
            amount: msg.value,
            isCompleted: false,
            timestamp: block.timestamp
        }));

        emit PromiseCreated(promises.length - 1, msg.sender, _description, msg.value);
    }

    // Complete the Promise and withdraw funds
    function completePromise(uint256 _id) public {
        Promise storage userPromise = promises[_id];

        require(msg.sender == userPromise.owner, "Only the promise maker can complete it.");
        require(!userPromise.isCompleted, "This promise is already completed.");
        require(address(this).balance >= userPromise.amount, "Contract insufficient funds.");

        userPromise.isCompleted = true;
        
        // Return the funds to the user
        (bool sent, ) = msg.sender.call{value: userPromise.amount}("");
        require(sent, "Failed to send CELO back.");

        emit PromiseCompleted(_id, msg.sender);
    }

    // View function to see how many promises exist
    function getPromiseCount() public view returns (uint256) {
        return promises.length;
    }
}

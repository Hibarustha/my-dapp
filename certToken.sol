// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CertToken is ERC20, Ownable {
    mapping(bytes32 => bool) public validCertificates;

    constructor() ERC20("CertToken", "CERT") Ownable(msg.sender) { // <-- Fix: Pass msg.sender to Ownable
        _mint(msg.sender, 1000000 * 10**decimals());
    }

    function addValidCertificate(bytes32 hash) public onlyOwner {
    validCertificates[hash] = true;
    }
    function mintCertificateToken(bytes32 certificateHash, address recipient) public onlyOwner {
        require(validCertificates[certificateHash], "Invalid certificate");
        _mint(recipient, 1 * 10**decimals());
    }
}
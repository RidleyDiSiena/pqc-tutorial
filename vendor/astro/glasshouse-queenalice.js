// PQC Wonderland: texts for Looking-Glass House (tab glasshouse: the same TLS 1.3 handshake run three times, classical,
// hybrid and pure ML-KEM) and Queen Alice (tab queenalice: TLS 1.3 with pure ML-KEM key exchange). See README.md.
// Cast: Alice (client) stays Alice; the Red Queen (server) is Bob; the Cheshire Cat is Eve where it only records (glasshouse)
// and Mallory where it may also flip a bit (queenalice); the Jabberwock is the quantum adversary (harvest now, decrypt later),
// and its three dreams are the three scenarios: Shor's algorithm, a lattice break, both.

// The "why" and "sub" texts shared by both tabs' quantum-adversary scenes
const WHY_HNDL = {
  b: 'Harvest now, decrypt later, three times. In the classical handshake the key exchange was $1 alone, so a quantum computer running Shor\'s algorithm recovers the whole secret and, with it, every record: the certificate and the application data. In the hybrid handshake it recovers half a secret, which is worth nothing. In the pure handshake there is no classical half to recover.$2',
  a: 'Harvest now, decrypt later, played three times. In the classical handshake the key exchange was $1 alone, so Shor\'s algorithm gives the adversary the whole shared secret, and with it every record: the certificate (encrypted in TLS 1.3, but not from an adversary who holds the handshake keys) and the application data. In the hybrid handshake it yields half of the HKDF input, which is worth nothing. In the pure handshake it yields nothing at all.$2',
  x: 'Harvest now, decrypt later, played three times. In the classical handshake the key exchange was $1 alone: Shor\'s algorithm computes the discrete logarithm of one public value, so the adversary derives the same Handshake Secret (HKDF-Extract over the same transcript hash), the server handshake traffic key, and from the decrypted flight the application traffic secrets: the certificate and the application data come out. In the hybrid handshake the concatenated IKM is ss_ML-KEM ‖ ss_curve; knowing the second half and guessing zeros for the first gives a wrong Handshake Secret and the first sealed record fails its tag. In the pure handshake the IKM is ss_ML-KEM alone.$2',
};

export default {
  tabs: {
    // ============================ Looking-Glass House → Three handshakes compared ============================
    glasshouse: {
      actors: { 'gh-a-cat': 'hostile', 'gh-a-jabber': 'hostile' },
      static: {
        '.tab-btn[data-tab="glasshouse"] .fun': 'Three handshakes compared',
        '#tab-glasshouse > h2': 'Three key exchanges, side by side <span class="h2-sub">classical · hybrid (RFC 10024) · pure (draft-ietf-tls-mlkem): every TLS 1.3 group in the wild</span>',
        '#tab-glasshouse > p:nth-of-type(1)': {
          b: 'The same TLS 1.3 handshake is run three times at once: the same server (Bob), the same certificate, the same application message. Only the key exchange differs: a classical group alone (X25519, X448, a NIST curve or a finite-field group), a hybrid of a classical group and ML-KEM (one of RFC 10024\'s three), or ML-KEM alone (512, 768 or 1024, from draft-ietf-tls-mlkem, which is still a draft). Eve records all three handshakes. Years later a quantum computer running Shor\'s algorithm tries to open the recordings. Only the registered groups are compared here.',
          a: 'The same TLS 1.3 handshake, three times side by side: the same server (Bob), the same certificate and signature, the same application data. Only the key_share differs: a classical group alone (X25519, X448, a NIST curve, or a finite-field group), both halves (one of RFC 10024\'s three hybrids), or ML-KEM alone (512, 768 or 1024, draft-ietf-tls-mlkem). Eve records all three, and later the quantum adversary runs Shor\'s algorithm against the recordings. Only IANA-registered groups are compared here.',
          x: 'The same TLS 1.3 handshake (RFC 8446, server-authenticated, no PSK) run three times with one certificate, one cipher suite and one application message; only supported_groups and key_share differ: a classical group alone (x25519/x448, RFC 7748; secp256r1/384r1/521r1 as uncompressed points; ffdhe2048/3072/4096, RFC 7919), a hybrid (X25519MLKEM768, SecP256r1MLKEM768 or SecP384r1MLKEM1024, RFC 10024: the shared secret is ss_ML-KEM ‖ ss_curve), or ML-KEM alone (MLKEM512/768/1024, draft-ietf-tls-mlkem, Informational: the shared secret is the 32-byte ML-KEM secret). Eve records all three; the quantum adversary is then handed what Shor\'s algorithm would compute from the two classical public values, and nothing for the lattice half. Only the registered groups are compared here.',
        },
        '#gh-a-alice .role': 'Client · three handshakes',
        '#gh-a-cat .name': 'Eve',
        '#gh-a-cat .role': 'Records all three',
        '#gh-a-queen .name': 'Bob',
        '#gh-a-queen .role': 'Server · one certificate',
        '#gh-a-jabber .name': 'The quantum adversary',
        '#gh-a-jabber .role': 'Later · has Shor\'s algorithm, no lattice break',
        '#tab-glasshouse .sizes > h3': 'Record by record, in bytes',
        '#tab-glasshouse .sizes > p:not(.cmpnote)': {
          b: 'The size of each record as it went over the wire, in the three handshakes. The highlighted rows are the ones that differ.',
          a: 'Each TLS record as it went over the wire in the three handshakes. The highlighted rows are the ones that differ: only the two hellos carry the key exchange.',
          x: 'Each TLS record (5-byte header included) as it went over the wire in the three handshakes. The highlighted rows differ by more than ECDSA\'s DER wobble: only ClientHello and ServerHello carry the key_share, so only they change size with the group.',
        },
        '#tab-glasshouse .ledger > h3': 'What happened, three times',
        '#tab-glasshouse .ledger > p.sub': 'Three real TLS 1.3 handshakes in your browser, with the same code as the TLS 1.3 handshake tab. <span class="up">Newest step on top.</span>',
        '#tab-glasshouse > h3:nth-of-type(1)': 'Three things in each recording',
        '#tab-glasshouse > p:nth-of-type(2)': {
          b: 'What the quantum adversary could recover from each recording is the whole lesson. Three things were in each recording:',
          a: 'What the quantum adversary could recover from each recording is the whole lesson. Each recording held three things:',
          x: 'What the quantum adversary could recover from each recording is the whole lesson. Each recording held three things, and only one of them decided the outcome:',
        },
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(1) > h4': 'Bob\'s certificate',
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(1) > p': {
          b: 'The same certificate in all three handshakes, and it decided nothing for the quantum adversary. It proves who the server was. Forge it later (ECDSA and RSA both fall to Shor\'s algorithm) and you can impersonate Bob in a new connection; you still cannot open this recording. Its key never enters the key schedule.',
          a: 'The same certificate in all three handshakes, and it decided nothing in the quantum adversary\'s column. It proves who the server was at the time. Forge it later (ECDSA and RSA both fall to Shor\'s algorithm) and you can impersonate Bob in a new connection; you still cannot open this recording. Its key never enters the key schedule.',
          x: 'The same certificate and CertificateVerify in all three handshakes, and they decided nothing in the quantum adversary\'s column. The signature over the transcript hash proves who the server was at the time. Forge the key later (ECDSA and RSA both fall to Shor\'s algorithm) and you can impersonate Bob in a new connection; you still cannot open this recording. The certificate\'s key never enters the key schedule: HKDF-Extract takes only the key_share secret.',
        },
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(2) > h4': 'The cipher suite',
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(2) > p': {
          b: 'Identical in all three, and never the weak point. A quantum computer (Grover\'s algorithm) at most halves a symmetric key\'s strength, and AES-128 is NIST\'s own yardstick for post-quantum category 1. A strong cipher is only as private as the key it was handed.',
          a: 'Identical in all three, and never the weak point. Grover at most halves a symmetric key\'s strength, and AES-128 is NIST\'s own yardstick for post-quantum category 1; AES-256 and ChaCha20 are the other two suites TLS 1.3 uses. A strong AEAD is only as private as the key it was handed.',
          x: 'Identical in all three, and never the weak point. Grover\'s algorithm at most halves a symmetric key\'s effective strength, and AES-128 is NIST\'s own yardstick for post-quantum security category 1; AES-256-GCM and ChaCha20-Poly1305 are the other two suites TLS 1.3 uses. The AEAD is only as private as the traffic key HKDF-Expand-Label handed it.',
        },
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(3) > h4': 'The shared secret',
        '#tab-glasshouse .table3:not(.two) > .thing:nth-of-type(3) > p': {
          b: 'The only record that differed, and the only one that mattered. With X25519 alone the quantum adversary recovers it. Through ML-KEM, alone or in the hybrid, it stays secret.',
          a: 'The only field that differed, and the only one that mattered. With X25519 alone the quantum adversary recovers the shared secret. Through ML-KEM, alone or in the hybrid, it stays secret.',
          x: 'The only field that differed, and the only one that mattered: the key_share, the key schedule\'s only input. With a curve alone Shor\'s algorithm recovers the shared secret from the two public values. Through ML-KEM, alone or concatenated in the hybrid, nothing known computes ss_ML-KEM from ek and ct.',
        },
        '#tab-glasshouse > h3:nth-of-type(2)': 'Hybrid or pure ML-KEM: the honest case for each',
        '#tab-glasshouse > p:nth-of-type(3)': {
          b: 'The comparison above shows one direction only: the quantum computer breaks the curve and ML-KEM holds. The argument has to be told both ways, and the pure handshake has an argument of its own.',
          a: 'The comparison above shows one direction only: the quantum computer breaks the curve and ML-KEM holds. The argument has to be told both ways, and the pure handshake has an argument of its own.',
          x: 'The comparison above shows one direction only: Shor\'s algorithm breaks the curve and ML-KEM holds. The argument has to be told both ways (a classical break of ML-KEM with no quantum computer), and the pure handshake has an argument of its own.',
        },
        '#tab-glasshouse .table3.two > .thing:nth-of-type(1) li:nth-of-type(4)': '<b>What it costs.</b> 32 bytes each way for X25519 and one scalar multiplication, a few hundred microseconds; two code paths to audit instead of one. What it does not buy: nothing here survives Shor\'s algorithm and a lattice break together.',
        '#tab-glasshouse .table3.two > .thing:nth-of-type(2) > h4': 'Why ML-KEM alone may be enough',
        '#tab-glasshouse .table3.two > .thing:nth-of-type(2) li:nth-of-type(3)': '<b>Bytes and time.</b> The pure handshake saves 32, 65 or 97 bytes in each hello and 32 in the secret, small beside the 1184 + 1088 of ML-KEM-768 itself. ML-KEM is faster than X25519 on most CPUs, so the curve is the slower half and the pure handshake drops it.',
        '#tab-glasshouse .table3.two > .thing:nth-of-type(2) li:nth-of-type(4)': '<b>The bet, stated plainly.</b> Pure ML-KEM is the best protected against the quantum computer everyone expects and the least protected against the mathematical surprise nobody expects. It wagers that no lattice break comes; the hybrid wagers 32 bytes that one might.',
        '#tab-glasshouse > p.foot': 'Three calls of one engine (<code>tlsPlay</code>), which uses the same message builders, key schedule and record layer as the TLS 1.3 handshake tab. Pick one group of each kind: classical (x25519 and x448, RFC 7748; secp256r1, secp384r1 and secp521r1 as uncompressed points; ffdhe2048/3072/4096, RFC 7919, with the shared secret left-padded to the prime, computed here with BigInt and also in OpenSSL), hybrid (the three of RFC 10024) and pure (MLKEM512/768/1024, draft-ietf-tls-mlkem), plus the cipher suite. A classical or pure client lists only its group in supported_groups; a hybrid client lists the hybrid and then its classical half. The quantum adversary\'s computer is simulated: it is handed the classical shared secret, which is what Shor\'s algorithm would compute from the two public values on the wire, whichever curve or field they live in. Nothing is known that computes ss<sub>ML-KEM</sub> from ek and ct, so it guesses zeros.',
      },
      exact: {
        // controls
        'The Queen\'s warrant, for all three': 'Bob\'s certificate, for all three',
        // the caption at rest
        '“Let\'s pretend the glass has got all soft like gauze, so that we can get through.”': 'Three TLS 1.3 handshakes, side by side.',
        'Press Play, or Step: each step moves all three games one phase on.': 'Press Play, or Step: each step moves all three handshakes one phase on.',
        // the three panels' rows and the table
        'the Queen': 'Bob',
        'Finished, the Queen\'s': 'Finished, Bob\'s',
        // readouts
        'three boards': 'three handshakes',
        'crowned, three times': 'handshake complete, three times',
        'three cups of tea': 'three application records',
        // couriers
        'three Finished, three teas': 'three Finished, three application records',
        // step headings
        'The Red Queen': 'Bob',
        'Alice → the Queen, ×3': 'Alice → Bob, ×3',
        'The Red Queen → Alice, ×3': 'Bob → Alice, ×3',
        'Alice and the Queen, ×3': 'Alice and Bob, ×3',
        'Alice ⇄ the Queen, ×3': 'Alice ⇄ Bob, ×3',
        'The Jabberwock': 'The quantum adversary',
        // byte labels
        'the warrant': 'the certificate',
        'the classical recording, decrypted: the warrant': 'the classical recording, decrypted: the certificate',
        // scene 0: one certificate
        'Holding the warrant fixed is the point: whatever happens differently in the three games, the certificate cannot be the reason.': {
          b: 'The certificate is the same in all three handshakes on purpose: whatever differs between them, the certificate cannot be the reason.',
          a: 'Holding the certificate fixed is the point: whatever happens differently in the three handshakes, the certificate cannot be the reason.',
          x: 'Holding the certificate (and so the CertificateVerify scheme) fixed is the point: whatever happens differently in the three handshakes, authentication cannot be the reason. Only supported_groups, key_share and the HKDF input vary.',
        },
        // scene 1: ClientHello
        'Square 1, three times. The first difference is Alice\'s key_share.': 'ClientHello, three times. The first difference is Alice\'s key_share.',
        // scene 2: ServerHello
        'Square 2, three times. The Queen answers in kind.': 'ServerHello, three times. Bob answers in kind.',
        'A point for a point (Diffie-Hellman), a ciphertext for a key (a KEM), or both. This is the last square the Cat can read in any game.': {
          b: 'A public value for a public value (Diffie-Hellman), a ciphertext for a public key (a KEM), or both. This is the last message Eve can read in any of the three.',
          a: 'A point for a point (Diffie-Hellman), a ciphertext for an encapsulation key (a KEM), or both. This is the last message Eve can read in any handshake.',
          x: 'A point for a point (Diffie-Hellman), a ciphertext for an encapsulation key (KEM Encaps), or both concatenated (RFC 10024: ct ‖ point). The ServerHello is the last plaintext handshake message; every record after it is AEAD-protected under keys from the Handshake Secret.',
        },
        'In the classical game both sides do the same thing. In the KEM games they do not: Alice holds a key pair and the Queen only encapsulates to it, which is why the two directions carry different sizes.': {
          b: 'In the classical handshake both sides do the same thing. In the KEM handshakes they do not: Alice holds a key pair and Bob only encapsulates to it, which is why the two directions carry different sizes.',
          a: 'In the classical handshake both sides do the same thing. In the KEM handshakes they do not: Alice holds a key pair and Bob only encapsulates to it, which is why the two directions carry different sizes.',
          x: 'Diffie-Hellman is symmetric: both sides send a public value of the same length. A KEM is not: Alice sends the encapsulation key ek (1184 B for ML-KEM-768), Bob runs Encaps(ek) and sends the ciphertext ct (1088 B); the hybrid key_share is ML-KEM\'s part ‖ the curve\'s part in each direction.',
        },
        // scene 3: the key schedule
        'The key schedule does not know or care which group produced its input. That is why TLS could add hybrids and pure KEMs without changing it: the only change is what goes in at the Handshake Secret.': {
          b: 'The key schedule does not know or care which group produced its input. That is why TLS could add hybrids and pure KEMs without changing it: the only change is what goes in at the Handshake Secret.',
          a: 'The key schedule does not know or care which group produced its input. That is why TLS could add hybrids and pure KEMs without changing it: the only change is what goes in at the Handshake Secret.',
          x: 'The key schedule (RFC 8446 §7.1) takes the shared secret as HKDF-Extract\'s IKM at the Handshake Secret and nowhere else; it does not know or care which group produced it, or how long it is. That is why TLS could add hybrids (a concatenated IKM) and pure KEMs without changing it.',
        },
        // scene 4: the sealed flight
        'Squares 3 to 7, three times. The Queen\'s sealed flight is the same size in every game.': 'EncryptedExtensions to Finished, three times. Bob\'s sealed flight is the same size in every handshake.',
        'Three different Handshake Secrets, so three different keys, but the same messages inside: the certificate does not know which group was used, and neither does the signature, except through the transcript hash it signs.': {
          b: 'Three different Handshake Secrets, so three different keys, but the same messages inside: the certificate does not know which group was used, and neither does the signature, except through the transcript hash it signs.',
          a: 'Three different Handshake Secrets, so three different keys, but the same messages inside: the certificate does not know which group was used, and neither does the signature, except through the transcript hash it signs.',
          x: 'Three different Handshake Secrets, so three different server_handshake_traffic_secrets and AEAD keys, but the same plaintext messages inside: the certificate does not depend on the group, and neither does the CertificateVerify signature, except through Transcript-Hash(ClientHello … Certificate), which covers both key_shares.',
        },
        'differs in every game': 'differs in every handshake',
        // scene 5: Finished and application data
        'Square 8, three times, and tea. Every game ends the same way.': 'Finished, three times, and application data. Every handshake ends the same way.',
        'The cost of the second half is paid in the two hellos and nowhere else. Every sealed record after them is the same size in all three games.': {
          b: 'The extra bytes of a post-quantum key exchange are paid in the two hellos and nowhere else. Every sealed record after them is the same size in all three handshakes.',
          a: 'The cost of the post-quantum half is paid in the two hellos and nowhere else. Every sealed record after them is the same size in all three handshakes.',
          x: 'The cost of the post-quantum half (ek in ClientHello, ct in ServerHello) is paid in the two hellos and nowhere else. Every AEAD-protected record after them is the same size in all three handshakes: same plaintext, same 16-byte tag.',
        },
        // scene 6: the quantum adversary
        'Years later the Jabberwock wakes. One recording opens; two stay shut.': 'Years later, with a quantum computer. One recording opens; two stay shut.',
        'Something is wrong with the Jabberwock\'s results.': 'Something is wrong with the quantum adversary\'s results.',
        'Only the classical game opened. The one square that differed decided everything; the warrant and the teapot decided nothing.': 'Only the classical handshake opened. The one field that differed decided everything; the certificate and the cipher suite decided nothing.',
        'Something is wrong: the Jabberwock\'s results do not match the story.': 'Something is wrong: the quantum adversary\'s results do not match the expected outcome.',
      },
      patterns: [
        // a readout with a line break
        [/^handed all three recordings\nto the Jabberwock$/, 'handed all three recordings\nto the quantum adversary'],
        // a readout with a line break
        [/^hellos: every public value\nof all three games$/, 'hellos: every public value\nof all three handshakes'],
        // scene 0
        [/^The Red Queen draws up one (.+?) warrant for all three games( \(an RSA key takes a moment to grow\))?\.$/, 'Bob issues one $1 certificate for all three handshakes$2.'],
        [/^Then three games are played in full, in your browser, all with (\S+)\. The steps below reveal them square by square\.$/, {
          b: 'Then three handshakes are run in full, in your browser, all with $1. The steps below show them phase by phase.',
          a: 'Then three handshakes are played in full, in your browser, all with $1. The steps below reveal them phase by phase.',
          x: 'Then three complete handshakes (RFC 8446, server-authenticated, no PSK) are played in your browser, all with $1. The steps below reveal them phase by phase; every record is kept for the comparison table.',
        }],
        [/^(.+) warrant\n(\d+) B, the same in all three$/, '$1 certificate\n$2 B, the same in all three'],
        [/^One (.+?) certificate \((\d+) B\) for all three games; three handshakes played in full$/, 'One $1 certificate ($2 B) for all three handshakes; three handshakes played in full'],
        // scene 1
        [/^Only the supported_groups list and the key_share differ\. The cipher suites \((\S+) first\), the signature algorithms and the server name are identical in all three\.$/, {
          b: 'Only the supported_groups list and the key_share differ. The cipher suites ($1 first), the signature algorithms and the server name are the same in all three.',
          a: 'Only the supported_groups list and the key_share differ. The cipher suites ($1 first), the signature algorithms and the server name are identical in all three.',
          x: 'Only the supported_groups extension and the key_share extension differ. The cipher_suites list ($1 first), signature_algorithms, server_name and supported_versions are identical in all three ClientHellos.',
        }],
        // scene 2: the hybrid and classical server shares say "her"
        [/^her (\S+) (point|value)$/, 'his $1 $2'],
        [/^(.+) ‖ her (\S+) (point|value)$/, '$1 ‖ his $2 $3'],
        // scene 3
        [/^HKDF-Extract \((\S+)\) takes (.+?) bytes of shared secret and produces a Handshake Secret\. From here the three games are indistinguishable in shape\.$/, {
          b: 'HKDF-Extract ($1) takes $2 bytes of shared secret and produces a Handshake Secret. From here the three handshakes look the same.',
          a: 'HKDF-Extract ($1) takes $2 bytes of shared secret and produces a Handshake Secret. From here the three handshakes are indistinguishable in shape.',
          x: 'HKDF-Extract($1; salt = Derive-Secret(Early Secret, "derived", ""), IKM = $2 bytes of shared secret) produces the Handshake Secret. From here the three handshakes are indistinguishable in shape.',
        }],
        [/^Handshake Secret = HKDF-Extract\(derived, shared secret of (.+?) B\); both sides agree in every game: (\w+)$/, 'Handshake Secret = HKDF-Extract(derived, shared secret of $1 B); both sides agree in every handshake: $2'],
        [/^The Early Secret and the "derived" salt are the same (\d+) bytes in all three games \(no PSK\)\. The Handshake Secrets differ because the shared secrets do\.$/, 'The Early Secret and the "derived" salt are the same $1 bytes in all three handshakes (no PSK). The Handshake Secrets differ because the shared secrets do.'],
        // scene 4
        [/^EncryptedExtensions, the (.+?) certificate, its CertificateVerify and the Finished, each sealed with (\S+): the records are the same length whatever the key exchange was, because none of them carries it\.$/, {
          b: 'EncryptedExtensions, the $1 certificate, its CertificateVerify and the Finished, each encrypted with $2: the records are the same length whatever the key exchange was, because none of them carries it.',
          a: 'EncryptedExtensions, the $1 certificate, its CertificateVerify and the Finished, each sealed with $2: the records are the same length whatever the key exchange was, because none of them carries it.',
          x: 'EncryptedExtensions, the $1 certificate, its CertificateVerify and the Finished, each an AEAD record under $2 with the server handshake traffic key: the records are the same length whatever the key exchange was, because none of them carries it (the ECDSA signature wobbles by a byte or two).',
        }],
        // scene 5
        [/^“Queen Alice!” three times over\. The only rows that differed were the two hellos( \(and ECDSA's byte of wobble\))?\.$/, 'Three complete handshakes. The only rows that differed were the two hellos$1.'],
        // scene 6
        [/^Shor hands him ss_(\S+) from the two public (points|values)\. In the classical game that is the whole secret\. In the hybrid it is (half|a third), and (half|a third) is nothing\. In the (.+?) game there was no classical half to take\. The ML-DSA warrant kept him from forging the Queen as well, but that was never what opened the recording\.$/, {
          b: 'Shor\'s algorithm gives the adversary ss_$1 from the two public $2. In the classical handshake that is the whole secret. In the hybrid it is $3, and $4 is nothing. In the $5 handshake there was no classical half to take. The ML-DSA certificate also kept the adversary from forging Bob\'s signature, but that was never what opened the recording.',
          a: 'Shor\'s algorithm hands the adversary ss_$1 from the two public $2. In the classical handshake that is the whole secret. In the hybrid it is $3, and $4 is nothing. In the $5 handshake there was no classical half to take. The ML-DSA certificate kept the adversary from forging Bob as well, but that was never what opened the recording.',
          x: 'Shor\'s algorithm hands the adversary ss_$1 from the two public $2 in the hellos. In the classical handshake that is the whole HKDF input. In the hybrid it is $3 of the concatenated IKM, and $4 is nothing: the Handshake Secret is wrong and the first sealed record fails its tag. In the $5 handshake there was no classical half to take. The ML-DSA certificate kept the adversary from forging Bob\'s CertificateVerify as well, but authentication was never what opened the recording.',
        }],
        [/^Shor hands him ss_(\S+) from the two public (points|values)\. In the classical game that is the whole secret\. In the hybrid it is (half|a third), and (half|a third) is nothing\. In the (.+?) game there was no classical half to take\. And the classical (.+?) warrant did not hurt the other two\.$/, {
          b: 'Shor\'s algorithm gives the adversary ss_$1 from the two public $2. In the classical handshake that is the whole secret. In the hybrid it is $3, and $4 is nothing. In the $5 handshake there was no classical half to take. And the classical $6 certificate did not hurt the other two.',
          a: 'Shor\'s algorithm hands the adversary ss_$1 from the two public $2. In the classical handshake that is the whole secret. In the hybrid it is $3, and $4 is nothing. In the $5 handshake there was no classical half to take. And the classical $6 certificate did not hurt the other two.',
          x: 'Shor\'s algorithm hands the adversary ss_$1 from the two public $2 in the hellos. In the classical handshake that is the whole HKDF input. In the hybrid it is $3 of the concatenated IKM, and $4 is nothing: the Handshake Secret is wrong and the first sealed record fails its tag. In the $5 handshake there was no classical half to take. And the classical $6 certificate did not hurt the other two: its key never enters the key schedule.',
        }],
        [/^Classical: OPENED \(the warrant and the tea\) · Hybrid: (OPENED|shut) · Pure KEM: (OPENED|shut)$/, 'Classical: OPENED (the certificate and the application data) · Hybrid: $1 · Pure KEM: $2'],
        [/^Harvest now, decrypt later, played three times\. In the classical game the key exchange was (\S+) alone, so Shor gives him the whole secret, and with it every record: the certificate \(sealed in TLS 1\.3, but not from him\) and the tea\. In the hybrid game he gets half a secret, which is worth nothing\. In the pure game he gets nothing at all\.( He can also forge .+? signatures now, but only for new conversations; that is why certificates can migrate later than key exchange\.)?\s*$/, WHY_HNDL],
        [/^(.+): his shared secret$/, '$1: the adversary\'s guess at the shared secret'],
        [/^Something went wrong in Looking-Glass House: ([\s\S]*)$/, 'Something went wrong in the comparison: $1'],
      ],
      names: [
        [/\bThe Red Queen's\b/g, "Bob's"], [/\bthe Red Queen's\b/g, "Bob's"], [/\bThe Red Queen\b/g, 'Bob'], [/\bthe Red Queen\b/g, 'Bob'],
        [/\bThe Queen's\b/g, "Bob's"], [/\bthe Queen's\b/g, "Bob's"], [/\bThe Queen\b/g, 'Bob'], [/\bthe Queen\b/g, 'Bob'],
        [/\bThe Jabberwock's\b/g, "The quantum adversary's"], [/\bthe Jabberwock's\b/g, "the quantum adversary's"], [/\bThe Jabberwock\b/g, 'The quantum adversary'], [/\bthe Jabberwock\b/g, 'the quantum adversary'],
        [/\bThe Cheshire Cat\b/g, 'Eve'], [/\bthe Cheshire Cat\b/g, 'Eve'], [/\bThe Cat's\b/g, "Eve's"], [/\bthe Cat's\b/g, "Eve's"], [/\bThe Cat\b/g, 'Eve'], [/\bthe Cat\b/g, 'Eve'],
        [/\bLooking-Glass House\b/g, 'the three-handshake comparison'], [/\bthe Eight Squares\b/g, 'the TLS 1.3 handshake tab'],
        [/\bwarrants\b/g, 'certificates'], [/\bwarrant\b/g, 'certificate'], [/\bthe tea\b/g, 'the application data'], [/\bthe teapot\b/g, 'the cipher suite'],
        [/\bgames\b/g, 'handshakes'], [/\bgame\b/g, 'handshake'], [/\bcrowned\b/g, 'complete'],
      ],
    },

    // ============================ Queen Alice → Pure ML-KEM handshake ============================
    queenalice: {
      actors: { 'qa-a-cat': 'hostile', 'qa-a-jabber': 'hostile' },
      static: {
        '.tab-btn[data-tab="queenalice"] .fun': 'Pure ML-KEM handshake',
        '#tab-queenalice > h2': 'TLS 1.3 with ML-KEM alone <span class="h2-sub">draft-ietf-tls-mlkem · MLKEM512 · MLKEM768 · MLKEM1024 · FIPS 203 §7</span>',
        '#tab-queenalice > .lede': {
          b: 'A TLS 1.3 handshake whose key exchange is ML-KEM alone: Alice sends one ML-KEM public key (512, 768 or 1024), Bob sends one ciphertext back, both hold a 32-byte secret, and there is no classical half to fall back on. Before he encapsulates, Bob checks Alice\'s key (FIPS 203\'s input checks); Mallory may flip one bit of the ciphertext (ML-KEM then returns a wrong secret silently, and the next record fails); and at the end the quantum adversary tries three scenarios on the recording. Press Step; set Depth for the fields and the bytes.',
          a: 'The pure ML-KEM handshake: one ML-KEM key (512, 768 or 1024) from Alice, one ciphertext back from Bob, a 32-byte shared secret, and no classical half to fall back on. Before encapsulating, Bob runs FIPS 203\'s encapsulation key check on Alice\'s key; Mallory may flip one bit of the ciphertext (implicit rejection, caught one record later); and at the end the quantum adversary tries three scenarios over the recording (Shor\'s algorithm, a lattice break, both). The groups come from draft-ietf-tls-mlkem, still a draft. Press Step; set Depth for the fields and the bytes.',
          x: 'TLS 1.3 (RFC 8446) with a pure group of draft-ietf-tls-mlkem: the client\'s key_share is an ML-KEM encapsulation key (MLKEM512/768/1024: 800, 1184 or 1568 B), the server\'s is the ciphertext (768, 1088 or 1568 B), and the shared secret fed to HKDF-Extract is the 32-byte ML-KEM secret alone; supported_groups lists that one group. Before Encaps, Bob runs the FIPS 203 §7.2 encapsulation key check (length, and ByteEncode₁₂(ByteDecode₁₂(ek)) = ek); Mallory may flip one bit of ct, which Decaps answers with the implicit-rejection key J(z ‖ ct′) (§7.3), surfacing as a bad_record_mac on the first sealed record; at the end the quantum adversary is handed what each scenario would yield (Shor\'s algorithm, a lattice break, both) and tries the records. Press Step; set Depth for the fields and the bytes.',
        },
        '#qa-a-alice .role': 'Client · one ML-KEM key',
        '#qa-a-cat .name': 'Mallory',
        '#qa-a-cat .role': 'On the wire · records, and may tamper',
        '#qa-a-queen .name': 'Bob',
        '#qa-a-queen .role': 'Server · checks the key, then encapsulates',
        '#qa-a-jabber .name': 'The quantum adversary',
        '#qa-a-jabber .role': 'Later · three scenarios',
        '#tab-queenalice .ledger > h3': 'The handshake, message by message',
        '#tab-queenalice .ledger > p.sub': 'Real TLS 1.3 bytes with a pure group (MLKEM512, MLKEM768 or MLKEM1024), built in your browser with the same builders as the TLS 1.3 handshake tab. Bob\'s key check and the ciphertext check are FIPS 203 §7.2 and §7.3, run for real. <span class="up">Newest step on top.</span>',
        '#tab-queenalice .sizes > h3': 'The quantum adversary: three scenarios',
        '#tab-queenalice .sizes > p:not(.cmpnote)': {
          b: 'The adversary is handed three recordings made with the same certificate: a classical handshake, a hybrid one (both run silently here) and the pure one above. In each scenario it gets what that scenario would give it (the X25519 secret if Shor\'s algorithm, the ML-KEM secret if a lattice break) and tries to decrypt the records for real. OPENED means the certificate and the application data came out.',
          a: 'The adversary is handed three recordings made with the same certificate: the classical and hybrid handshakes (played silently here) and the pure handshake above. It is handed what each scenario would give it (ss<sub>X25519</sub> for Shor\'s algorithm, ss<sub>ML-KEM</sub> for a lattice break) and tries the records for real. OPENED means the Certificate and the application data came out.',
          x: 'The adversary is handed three recordings made with the same certificate and cipher suite: x25519 and X25519MLKEM768 (played silently with the same engine) and the pure group above. For each scenario it is handed the secrets that scenario would yield (ss<sub>X25519</sub> from the two public points for Shor\'s algorithm, ss<sub>ML-KEM</sub> from ek and ct for a lattice break, zeros for what it lacks), rebuilds the Handshake Secret over the real hellos and tries the real records. OPENED means the server\'s flight decrypted and the Certificate and the application data came out.',
        },
        '#tab-queenalice .sizes > p.cmpnote': {
          b: 'No lattice break is known: nothing, quantum or classical, computes the ML-KEM secret from ek and ct today. These scenarios are the argument for hybrids; the pure handshake is the bet that no lattice break comes.',
          a: 'No lattice break is known: nothing, quantum or classical, computes ss<sub>ML-KEM</sub> from ek and ct today. The scenarios are the argument for hybrids; the pure handshake is the bet that no lattice break comes.',
          x: 'No lattice break is known: nothing, quantum or classical, computes ss<sub>ML-KEM</sub> from ek and ct today (Module-LWE with the FIPS 203 parameters). The scenarios are the argument for hybrids (RFC 10024); the pure handshake (draft-ietf-tls-mlkem) is the bet that no lattice break comes. Hybrids of two post-quantum families are experimental and are not shown in this skin.',
        },
        '#tab-queenalice > p.foot': 'Construction: RFC 8446 with any of the three cipher suites and a pure group of draft-ietf-tls-mlkem: MLKEM512 (0x0200; ek 800 B, ct 768 B), MLKEM768 (0x0201; 1184, 1088) or MLKEM1024 (0x0202; 1568, 1568). The client\'s key_share is the encapsulation key, the server\'s is the ciphertext, and the shared secret is the 32-byte ML-KEM secret alone; the client\'s supported_groups lists the one group and nothing else, so a server without ML-KEM has no group to retry with. The server\'s check is FIPS 203 §7.2 (the encapsulation key check: the set\'s length, and ByteEncode₁₂(ByteDecode₁₂(ek)) = ek, i.e. every coefficient below q = 3329) and §7.3 (the ciphertext check: the set\'s length, and Decaps with implicit rejection: K̄ = J(z ‖ c) = SHAKE256(z ‖ c, 32) when re-encryption does not match); a failed check is an illegal_parameter alert in TLS, and a silently rejected ciphertext surfaces as the first sealed record failing its tag. Certificates and signatures as on the TLS 1.3 handshake tab. The quantum adversary\'s scenarios are simulated by handing it the secrets each scenario would yield; the classical (x25519) and hybrid (X25519MLKEM768) recordings are played with <code>tlsPlay</code>, the same certificate and the same suite. The groups are draft-ietf-tls-mlkem\'s (Connolly; the page cites revision 09, July 2026; the draft is Informational and its groups are Recommended = N in the IANA registry).',
      },
      exact: {
        // controls
        'The Queen\'s warrant': 'Bob\'s certificate',
        'The Queens\' examination': 'Bob\'s check of the key',
        'Alice passes: a well-formed ek, an honest wire': 'Alice passes: a well-formed ek, an untouched wire',
        'the Cat flips one bit of the ciphertext': 'Mallory flips one bit of the ciphertext',
        'Wake the Jabberwock at the end: three dreams': 'At the end, the quantum adversary: three scenarios',
        // the board key and the caption at rest
        'the key exchange: ML-KEM alone, the only crown': 'the key exchange: ML-KEM alone, no classical half',
        '“It\'s my own invention.”': 'A TLS 1.3 handshake with ML-KEM alone.',
        'Press Play, or Step through one move at a time.': 'Press Play, or Step through one message at a time.',
        'Press Play, or Step through one move at a time. Open any step to go down the rabbit hole.': 'Press Play, or Step through one message at a time. Open any step to go down the rabbit hole.',
        // step headings
        'Alice → the Queen': 'Alice → Bob',
        'The Red Queen': 'Bob',
        'The Red Queen → Alice': 'Bob → Alice',
        'The Cheshire Cat': 'Mallory',
        'Alice ⇄ the Red Queen': 'Alice ⇄ Bob',
        'The Jabberwock': 'The quantum adversary',
        // the dreams table
        'he dreams of…': 'the scenario',
        'Shor': 'Shor\'s algorithm',
        'a quantum computer: every classical half falls': 'a quantum computer: every classical half falls',
        'A lattice surprise': 'A lattice break',
        'a mathematical break of ML-KEM; none is known': 'a mathematical break of ML-KEM; none is known',
        'Shor and the lattice surprise': 'Shor\'s algorithm and a lattice break',
        // deep-field keys with lore
        '“Can you do Addition?” the length': 'the length',
        '“Can you do Division?” the modulus check': 'the modulus check',
        'the pure recording under the surprise: the warrant': 'the pure recording under a lattice break: the certificate',
        // readouts
        'failed the examination': 'failed the key check',
        'crowned: application keys': 'handshake complete: application keys',
        // Alice's key
        'Before her first move, Alice makes one key.': 'Before the ClientHello, Alice makes one key.',
        'On the Eight Squares Alice made two keys. Here the whole key exchange rests on one lattice problem, which is the pure game\'s bargain: nothing to break if ML-KEM holds, nothing to fall back on if it does not.': 'In the hybrid handshake Alice made two keys. Here the whole key exchange rests on one lattice problem, which is the pure handshake\'s bargain: nothing to break if ML-KEM holds, nothing to fall back on if it does not.',
        'the implicit-rejection secret: what Decaps answers with when a ciphertext is wrong': 'the implicit-rejection secret: what Decaps answers with when a ciphertext is wrong',
        'SHA3-256(ek), stored in dk; the Queen will fold the same hash into the secret': 'SHA3-256(ek), stored in dk; Bob will fold the same hash into the secret',
        // ClientHello
        'Square 1. The ClientHello, with one group and one key_share.': 'The ClientHello, with one group and one key_share.',
        'The pure client offers no classical group. That is the choice this tab is about: nothing to fall back on if ML-KEM fails, nothing for a quantum computer to break if it holds. Everything here is readable, the Cat included; the key_share is public-key material and reading it is harmless.': {
          b: 'The pure client offers no classical group. That is the choice this tab is about: nothing to fall back on if ML-KEM fails, nothing for a quantum computer to break if it holds. Everything in this message is readable, by Mallory too; the key_share is a public key and reading it is harmless.',
          a: 'The pure client offers no classical group. That is the choice this tab is about: nothing to fall back on if ML-KEM fails, nothing for a quantum computer to break if it holds. Everything here is readable, Mallory included; the key_share is public-key material and reading it is harmless.',
          x: 'The pure client offers no classical group in supported_groups, so a HelloRetryRequest cannot fall back to one. That is the choice this tab is about: nothing to fall back on if ML-KEM fails, nothing for a quantum computer to break if it holds. The ClientHello is plaintext, Mallory reads all of it; the key_share is the ML-KEM encapsulation key, public by design (IND-CCA2 security does not depend on its secrecy).',
        },
        'what she accepts in the Queen\'s CertificateVerify: a separate choice from the key exchange': 'what she accepts in Bob\'s CertificateVerify: a separate choice from the key exchange',
        // the key check
        'The Red Queen refuses Alice\'s key.': 'Bob refuses Alice\'s key.',
        'Why refuse a key that is merely spelled oddly? Because H(ek) goes into the shared secret. If two byte strings could name one key, one key would have two hashes, and “the secret is bound to this exact key” would stop being true. noble refuses it too (“wrong publicKey modulus”): a good implementation never reaches Encaps.': {
          b: 'Why refuse a key that is merely written oddly? Because the hash of ek goes into the shared secret. If two byte strings could name one key, one key would have two hashes, and “the secret is bound to this exact key” would stop being true. The noble library refuses it too: a good implementation never reaches Encaps.',
          a: 'Why refuse a key that is merely spelled oddly? Because H(ek) goes into the shared secret. If two byte strings could name one key, one key would have two hashes, and “the secret is bound to this exact key” would stop being true. noble refuses it too (“wrong publicKey modulus”): a good implementation never reaches Encaps.',
          x: 'Why refuse a key that is merely spelled oddly? Because H(ek) = SHA3-256(ek) enters G(m ‖ H(ek)) and so the shared secret K. If two byte strings could name one key (a coefficient as q and as 0), one key would have two hashes, and the binding of the secret to this exact ek would stop being true; FIPS 203 §7.2 therefore requires ByteEncode₁₂(ByteDecode₁₂(ek)) = ek. noble refuses it too (“wrong publicKey modulus”): a conforming implementation never reaches Encaps.',
        },
        'Off with her key! The examination caught an ek that FIPS 203 forbids, before any secret was made.': 'Refused. The encapsulation key check caught an ek that FIPS 203 forbids, before any secret was made.',
        'The Queens examine the key, then the Red Queen locks a secret inside it.': 'Bob checks the key, then encapsulates a secret to it.',
        'Length, then the modulus check, and Alice passes. Then Encaps: a random m, the hash of Alice\'s key folded in, a ciphertext out. She never makes a key of her own.': {
          b: 'Length, then the modulus check, and Alice\'s key passes. Then Encaps: a random value m, the hash of Alice\'s key folded in, a ciphertext out. Bob never makes a key of his own.',
          a: 'Length, then the modulus check, and Alice passes. Then Encaps: a random m, the hash of Alice\'s key folded in, a ciphertext out. Bob never makes a key pair of his own.',
          x: 'Length, then the modulus check (FIPS 203 §7.2), and Alice passes. Then ML-KEM.Encaps (Algorithm 20): m ← 32 random bytes, (K, r) = G(m ‖ H(ek)), c = K-PKE.Encrypt(ek, m, r). Bob never makes a key pair of his own; the randomness is his, the key is hers.',
        },
        'A KEM is not a meeting of equals. Alice offered a lock; the Queen chose the secret (from her m), locked it in, and sends the box. Only Alice\'s dk opens it. Because the Queen alone chose the randomness, TLS leans on the transcript and both Finished messages to bind the result to both of them; that is also why a KEM cannot simply stand in for Diffie-Hellman in every protocol.': {
          b: 'A KEM is not symmetric. Alice offered a public key; Bob chose the secret (from his random m), encapsulated it, and sends the ciphertext. Only Alice\'s private key dk opens it. Because Bob alone chose the randomness, TLS relies on the transcript and both Finished messages to tie the result to both parties; that is also why a KEM cannot simply replace Diffie-Hellman in every protocol.',
          a: 'A KEM is not a meeting of equals. Alice offered an encapsulation key; Bob chose the secret (from his m), encapsulated it, and sends the ciphertext. Only Alice\'s dk opens it. Because Bob alone chose the randomness, TLS leans on the transcript and both Finished messages to bind the result to both of them; that is also why a KEM cannot simply stand in for Diffie-Hellman in every protocol.',
          x: 'A KEM is not a meeting of equals. Alice offered ek; Bob chose the secret (K is derived from his m and H(ek)), encapsulated it, and sends ct. Only Alice\'s dk opens it. Because Bob alone contributed randomness to K, TLS binds the result to both parties through the transcript hash (both hellos, both key_shares) in the key schedule and in both Finished HMACs; that is also why a KEM cannot stand in for Diffie-Hellman in protocols that rely on contributory behaviour.',
        },
        'In the hybrid game the Queen also ran a classical exchange here and had two secrets. Here she runs nothing else: one ciphertext, one secret, and the key schedule will take 32 bytes, as in the classical game.': 'In the hybrid handshake Bob also ran a classical exchange here and had two secrets. Here he runs nothing else: one ciphertext, one secret, and the key schedule will take 32 bytes, as in the classical handshake.',
        // ServerHello
        'Square 2. The ServerHello, and the Cat\'s paw on the wire.': 'The ServerHello, and Mallory on the wire.',
        'Square 2. The ServerHello: her random, the suite, and the box.': 'The ServerHello: his random, the suite, and the ciphertext.',
        'The Cat now holds ek and ct: the lock and the locked box. Nothing known, quantum or classical, opens the box without dk. In the classical game he held two points and needed a discrete logarithm; here he holds a lattice problem.': {
          b: 'Mallory now holds ek and ct: the public key and the ciphertext. Nothing known, quantum or classical, recovers the secret from them without dk. In the classical handshake he held two points and needed a discrete logarithm; here he faces a lattice problem.',
          a: 'Mallory now holds ek and ct: the encapsulation key and the ciphertext. Nothing known, quantum or classical, opens the ciphertext without dk. In the classical handshake he held two points and needed a discrete logarithm; here he holds a lattice problem.',
          x: 'Mallory now holds ek and ct, everything public in the key exchange. Nothing known, quantum or classical, recovers K from them without dk: that is Module-LWE at the FIPS 203 parameters. In the classical handshake he held two curve points and needed a discrete logarithm (which Shor\'s algorithm computes); here he holds a lattice problem, for which no quantum speed-up beyond generic ones is known.',
        },
        'A single bit, in a ciphertext with no integrity tag of its own. Decaps will not complain about it; the record layer will, one square later.': {
          b: 'A single bit, in a ciphertext with no integrity tag of its own. Decaps will not complain about it; the record layer will, one message later.',
          a: 'A single bit, in a ciphertext with no integrity tag of its own. Decaps will not complain about it; the record layer will, one record later.',
          x: 'A single bit flipped in ct, which has no integrity tag of its own (the ServerHello is plaintext). Decaps will not complain: the re-encryption check fails and it returns J(z ‖ ct′) silently (FIPS 203 §7.3, implicit rejection); the AEAD tag of the first sealed record will, one record later.',
        },
        // the key schedule
        'Where the whisper goes: the key schedule.': 'Where the secret goes: the key schedule.',
        'HKDF-Extract pours the 32-byte secret into the Handshake Secret. Everything protected from here on descends from it, and nothing else in the handshake does.': {
          b: 'HKDF-Extract turns the 32-byte secret into the Handshake Secret. Every key used from here on descends from it, and nothing else in the handshake does.',
          a: 'HKDF-Extract pours the 32-byte secret into the Handshake Secret. Everything protected from here on descends from it, and nothing else in the handshake does.',
          x: 'HKDF-Extract(salt = Derive-Secret(Early Secret, "derived", ""), IKM = ss_ML-KEM) is the Handshake Secret (RFC 8446 §7.1). The handshake and application traffic secrets, and so every AEAD key, descend from it; the certificate and signature never enter.',
        },
        // decapsulation
        'Alice opens the box, and climbs the same ladder.': 'Alice decapsulates, and derives the same keys.',
        'Alice opens the box. It opens, and the wrong secret comes out.': 'Alice decapsulates. Decaps returns, and the wrong secret comes out.',
        'Decaps(dk, ct): decrypt, re-encrypt, compare, and the comparison holds. The same 32 bytes as the Queen\'s, the same Handshake Secret, and nothing secret crossed the table.': {
          b: 'Decaps(dk, ct): decrypt, re-encrypt, compare, and the comparison holds. The same 32 bytes as Bob\'s, the same Handshake Secret, and nothing secret went over the wire.',
          a: 'Decaps(dk, ct): decrypt, re-encrypt, compare, and the comparison holds. The same 32 bytes as Bob\'s, the same Handshake Secret, and nothing secret crossed the wire.',
          x: 'ML-KEM.Decaps(dk, ct): m′ = K-PKE.Decrypt(dk_PKE, c), (K′, r′) = G(m′ ‖ H(ek)), c′ = K-PKE.Encrypt(ek, m′, r′), compared with c in constant time, and the comparison holds, so K′ is returned. The same 32 bytes as Bob\'s, the same Handshake Secret, and nothing secret crossed the wire.',
        },
        'Decaps(dk, ct′): decrypt, re-encrypt, compare, and the comparison fails. FIPS 203 does not raise an error; it returns J(z ‖ ct′), a secret nobody else can know, and lets the protocol find out later.': {
          b: 'Decaps(dk, ct′): decrypt, re-encrypt, compare, and the comparison fails. FIPS 203 does not raise an error; it returns a different secret, J(z ‖ ct′), that nobody else can know, and lets the protocol find out later.',
          a: 'Decaps(dk, ct′): decrypt, re-encrypt, compare, and the comparison fails. FIPS 203 does not raise an error; it returns J(z ‖ ct′), a secret nobody else can know, and lets the protocol find out later.',
          x: 'ML-KEM.Decaps(dk, ct′): the re-encryption c″ = K-PKE.Encrypt(ek, m′, r′) does not equal ct′, so Algorithm 18 returns K̄ = J(z ‖ ct′) = SHAKE256(z ‖ ct′, 32) instead of K′, in constant time and without an error. The protocol finds out at the first AEAD tag.',
        },
        'Implicit rejection is deliberate. A decapsulator that said “bad ciphertext” out loud would hand an attacker a chosen-ciphertext oracle, one bit per query. Silence plus a pseudorandom secret closes that door. The handshake still fails, one square later, at the first record that will not decrypt.': {
          b: 'Implicit rejection is deliberate. A decapsulator that said “bad ciphertext” out loud would give an attacker one bit of information per tampered ciphertext. Silence plus a pseudorandom secret closes that door. The handshake still fails, one record later, at the first record that will not decrypt.',
          a: 'Implicit rejection is deliberate. A decapsulator that said “bad ciphertext” out loud would hand an attacker a chosen-ciphertext oracle, one bit per query. Silence plus a pseudorandom secret closes that door. The handshake still fails, one record later, at the first record that will not decrypt.',
          x: 'Implicit rejection is deliberate (the FO transform with implicit rejection, FIPS 203 §7.3). A decapsulator that reported “bad ciphertext” would hand an attacker a chosen-ciphertext oracle, one bit per query, the kind of leak IND-CCA2 forbids. Returning the pseudorandom K̄ = J(z ‖ ct′) closes that door. The handshake still fails, one record later, at the first AEAD tag that will not verify.',
        },
        'Only she can do this: the box needs dk. The Cat holds ek and ct, every public value and no secret. The re-encryption inside Decaps is what makes ML-KEM safe against chosen ciphertexts: a nudged box opens onto noise.': {
          b: 'Only Alice can do this: decapsulation needs dk. Mallory holds ek and ct, every public value and no secret. The re-encryption inside Decaps is what makes ML-KEM safe against tampered ciphertexts: a modified ciphertext yields a useless, random-looking secret.',
          a: 'Only she can do this: decapsulation needs dk. Mallory holds ek and ct, every public value and no secret. The re-encryption inside Decaps is what makes ML-KEM safe against chosen ciphertexts: a modified ciphertext decapsulates to pseudorandom noise.',
          x: 'Only she can do this: Decaps needs dk_PKE, and z for the rejection path. Mallory holds ek and ct, every public value and no secret. The decrypt-then-re-encrypt inside Decaps (the Fujisaki-Okamoto transform) is what lifts K-PKE\'s IND-CPA security to IND-CCA2: a modified ciphertext fails re-encryption and decapsulates to J(z ‖ ct′), pseudorandom noise.',
        },
        'not the Queen\'s K: her K is inside a box that no longer matches': 'not Bob\'s K: his K is inside a ciphertext that no longer matches',
        // the sealed flight
        'Square 3. The first sealed square: EncryptedExtensions.': 'The first sealed message: EncryptedExtensions.',
        'An empty list tonight, but sealed all the same. From here the Cat sees record lengths and nothing else.': {
          b: 'An empty list here, but encrypted all the same. From here on Mallory sees record lengths and nothing else.',
          a: 'An empty list here, but sealed all the same. From here Mallory sees record lengths and nothing else.',
          x: 'An empty extension list here, but AEAD-protected all the same (RFC 8446 §4.3.1). From here Mallory sees record lengths and the outer content type and nothing else.',
        },
        'Square 5. The Queen\'s warrant: her Certificate.': 'Bob\'s Certificate.',
        'Square 6. The Queen signs the game so far: CertificateVerify.': 'Bob signs the transcript so far: CertificateVerify.',
        'The signature binds her identity to Alice\'s ek and her own ct, because both are in the transcript. A man in the middle who swapped either would change the hash and break the signature. Authentication happens here; confidentiality happened in square 2.': {
          b: 'The signature ties Bob\'s identity to Alice\'s ek and his own ct, because both are in the transcript. An attacker in the middle who swapped either would change the hash and break the signature. Authentication happens here; the secret was established at the ServerHello.',
          a: 'The signature binds his identity to Alice\'s ek and his own ct, because both are in the transcript. A man in the middle who swapped either would change the hash and break the signature. Authentication happens here; confidentiality happened at the ServerHello.',
          x: 'The signature over Transcript-Hash(ClientHello … Certificate) binds his identity to Alice\'s ek and his own ct, because both key_shares are in the transcript. A man in the middle who swapped either would change the hash and break the signature (EUF-CMA of the scheme is what is relied on). Authentication happens here; confidentiality was established at the ServerHello.',
        },
        'Square 7. The Queen\'s Finished.': 'Bob\'s Finished.',
        'An HMAC over the whole game so far, under a key only the two of them can have. This is where a wrong secret would finally show, if the record layer had not caught it first.': {
          b: 'An HMAC over the whole handshake so far, under a key only the two of them can have. This is where a wrong secret would finally show, if the record layer had not caught it first.',
          a: 'An HMAC over the whole transcript so far, under a key only the two of them can have. This is where a wrong secret would finally show, if the record layer had not caught it first.',
          x: 'HMAC(finished_key, Transcript-Hash(ClientHello … CertificateVerify)) with finished_key = HKDF-Expand-Label(s_hs, "finished", "", Hash.length). This is where a wrong shared secret would finally show, if the AEAD tag of the first sealed record had not caught it first.',
        },
        'The key confirmation. It proves she holds the same Handshake Secret, so she encapsulated to the very ek Alice sent. In a KEM handshake this message matters more than in a Diffie-Hellman one: it is the client\'s only proof that the Queen chose the secret with her key.': {
          b: 'The key confirmation. It proves Bob holds the same Handshake Secret, so he encapsulated to the very ek Alice sent. In a KEM handshake this message matters more than in a Diffie-Hellman one: it is the client\'s only proof that Bob made the secret with her key.',
          a: 'The key confirmation. It proves he holds the same Handshake Secret, so he encapsulated to the very ek Alice sent. In a KEM handshake this message matters more than in a Diffie-Hellman one: it is the client\'s only proof that Bob chose the secret with her key.',
          x: 'Explicit key confirmation. It proves he holds the same Handshake Secret, so he encapsulated to the very ek Alice sent and derived K from it. In a KEM handshake this message matters more than in a Diffie-Hellman one: K is chosen by the encapsulator alone, so this HMAC is the client\'s only proof that Bob computed the secret with her key and the shared transcript.',
        },
        // Alice reads the flight: the flipped bit surfaces
        'Square 3 will not open. Alice sends bad_record_mac, and the game is over.': 'The first sealed record will not open. Alice sends bad_record_mac, and the handshake is over.',
        'This is what implicit rejection looks like from outside: no complaint at Decaps, a failed tag at the record layer, and nothing learned by whoever flipped the bit. Compare X25519, where a nudged point still gives some shared secret and the failure looks exactly the same; the difference is inside the box, not on the wire.': {
          b: 'This is what implicit rejection looks like from outside: no complaint at Decaps, a failed tag at the record layer, and nothing learned by whoever flipped the bit. Compare X25519, where a modified point still gives some shared secret and the failure looks exactly the same; the difference is inside the KEM, not on the wire.',
          a: 'This is what implicit rejection looks like from outside: no complaint at Decaps, a failed tag at the record layer, and nothing learned by whoever flipped the bit. Compare X25519, where a nudged point still gives some shared secret and the failure looks exactly the same; the difference is inside the KEM, not on the wire.',
          x: 'This is what implicit rejection looks like from outside: no error at Decaps, a bad_record_mac at the record layer (RFC 8446 §5.2), and nothing learned by whoever flipped the bit: the alert is the same whatever the cause. Compare X25519, where a modified point still gives some shared secret and the failure looks exactly the same on the wire; the difference is inside the KEM (the FO re-encryption check), not in the protocol.',
        },
        'derived from K; also, her transcript hash differs from Alice\'s, since Alice hashed the ServerHello as it arrived': 'derived from K; also, his transcript hash differs from Alice\'s, since Alice hashed the ServerHello as it arrived',
        'RFC 8446 §5.2: a record that fails to decrypt is a bad_record_mac alert, and the connection ends. Nothing about the Queen\'s secret leaked: the Cat learned only that his bit was noticed.': 'RFC 8446 §5.2: a record that fails to decrypt is a bad_record_mac alert, and the connection ends. Nothing about Bob\'s secret leaked: Mallory learned only that his bit was noticed.',
        'Caught at square 3: the Cat\'s flipped bit turned Alice\'s secret into J(z ‖ ct′), silently, and the first sealed record gave it away.': 'Caught at the first sealed record: Mallory\'s flipped bit turned Alice\'s secret into J(z ‖ ct′), silently, and the record\'s tag gave it away.',
        // Alice reads the flight: all checks pass
        'Alice opens the squares one by one, and every check passes.': 'Alice opens the sealed records one by one, and every check passes.',
        'Something in the Queen\'s flight does not check.': 'Something in Bob\'s flight does not check.',
        'Three separate questions: is this certificate one I trust, does its key sign this very conversation, and do we hold the same keys? Only the last depends on the key exchange, and in a KEM handshake it is the one that proves the Queen encapsulated to her ek and not to somebody else\'s.': {
          b: 'Three separate questions: is this certificate one I trust, does its key sign this very conversation, and do we hold the same keys? Only the last depends on the key exchange, and in a KEM handshake it is the one that proves Bob encapsulated to her ek and not to somebody else\'s.',
          a: 'Three separate questions: is this certificate one I trust, does its key sign this very conversation, and do we hold the same keys? Only the last depends on the key exchange, and in a KEM handshake it is the one that proves Bob encapsulated to her ek and not to somebody else\'s.',
          x: 'Three separate checks: is this certificate trusted (pinned here; a browser would build a chain), does its key sign Transcript-Hash(ClientHello … Certificate), and does the Finished HMAC verify under a key derived from the same Handshake Secret? Only the last depends on the key exchange, and in a KEM handshake it is the one that proves Bob encapsulated to her ek and not to somebody else\'s.',
        },
        'Alice pins the Queen\'s self-signed certificate; a browser would build a chain': 'Alice pins Bob\'s self-signed certificate; a browser would build a chain',
        // Alice's Finished
        'Square 8. Alice\'s Finished, and she is crowned.': 'Alice\'s Finished, and the handshake is complete.',
        'Square 8: the Queen rejects Alice\'s Finished.': 'Bob rejects Alice\'s Finished.',
        '“Queen Alice!” Her HMAC over the whole game, under her handshake key. The Queen checks it, and both switch to the application traffic keys. One key exchange, one crown.': {
          b: 'Her HMAC over the whole handshake, under her handshake key. Bob checks it, and both switch to the application traffic keys. One key exchange, one secret, one complete handshake.',
          a: 'Her HMAC over the whole transcript, under her handshake traffic key. Bob checks it, and both switch to the application traffic keys. One key exchange, one secret.',
          x: 'HMAC(finished_key(c_hs), Transcript-Hash(ClientHello … server Finished)). Bob verifies it, and both switch to client_/server_application_traffic_secret_0 (derived from the Master Secret over the transcript through the server Finished). One key exchange, one 32-byte secret.',
        },
        'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0; the handshake keys are thrown away. Alice\'s Finished is her proof that she, holder of dk, opened the box: it is the KEM\'s answer to the question Diffie-Hellman answers by construction.': {
          b: 'The handshake is over. Both sides now use the application traffic secrets; the handshake keys are thrown away. Alice\'s Finished is her proof that she, holder of dk, decapsulated the ciphertext: it is the KEM\'s answer to a question Diffie-Hellman answers by construction.',
          a: 'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0; the handshake keys are thrown away. Alice\'s Finished is her proof that she, holder of dk, decapsulated the ciphertext: it is the KEM\'s answer to the question Diffie-Hellman answers by construction.',
          x: 'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0; the handshake traffic keys are discarded. Alice\'s Finished is her proof that she, holder of dk, decapsulated ct to the same K: in Diffie-Hellman both sides contribute to the secret by construction, in a KEM the decapsulator\'s possession of the secret has to be confirmed explicitly, and this HMAC is where.',
        },
        // the application data
        'Something did not check.': 'Something did not check.',
        // the scenarios
        'Years later the Jabberwock wakes, and dreams three dreams over the pure recording.': 'Years later, the quantum adversary tries three scenarios on the pure recording.',
        'With Shor alone there is nothing for him to break: no classical half anywhere in the pure game. If ML-KEM itself were ever broken, the pure recording would open outright, while the hybrid one would still need Shor as well. That is the whole case for two crowns, and the whole cost of one.': {
          b: 'With Shor\'s algorithm alone there is nothing to break: no classical half anywhere in the pure handshake. If ML-KEM itself were ever broken, the pure recording would open outright, while the hybrid one would still need a quantum computer as well. That is the whole case for a hybrid, and the whole cost of going pure.',
          a: 'With Shor\'s algorithm alone there is nothing for the adversary to break: no classical half anywhere in the pure handshake. If ML-KEM itself were ever broken, the pure recording would open outright, while the hybrid one would still need Shor\'s algorithm as well. That is the whole case for the hybrid, and the whole cost of the pure group.',
          x: 'With Shor\'s algorithm alone there is nothing for the adversary to break: the HKDF input is ss_ML-KEM and nothing else. If ML-KEM itself were ever broken, the pure recording would open outright, while the hybrid one (IKM = ss_ML-KEM ‖ ss_X25519) would still need Shor\'s algorithm for the curve half. That is the whole case for RFC 10024\'s hybrids, and the whole cost of draft-ietf-tls-mlkem\'s pure groups.',
        },
        'The guesses are what each dream hands him: the classical secret from Shor (played by the Queen\'s own scalar) and ss_ML-KEM from the lattice surprise (played by the Queen\'s own secret), zeros for what he lacks.': 'The guesses are what each scenario hands the adversary: the classical secret from Shor\'s algorithm (simulated with Bob\'s own scalar) and ss_ML-KEM from the lattice break (simulated with Bob\'s own secret), zeros for what it lacks.',
        'shut: the first sealed record fails its tag': 'shut: the first sealed record fails its tag',
        'Something is wrong: the Jabberwock\'s dreams do not match the story.': 'Something is wrong: the quantum adversary\'s results do not match the expected outcome.',
      },
      patterns: [
        // a readout with a line break
        [/^square 3 will not open\nbad_record_mac$/, 'EncryptedExtensions will not open\nbad_record_mac'],
        // a readout with a line break
        [/^handed three recordings\nto the Jabberwock$/, 'handed three recordings\nto the quantum adversary'],
        // Alice's key
        [/^An (\S+) key pair and nothing else: no classical scalar, no fallback\. The crown will be hers alone, and so will the risk\.$/, {
          b: 'An $1 key pair and nothing else: no classical key, no fallback. The security rests on ML-KEM alone, and so does the risk.',
          a: 'An $1 key pair and nothing else: no classical scalar, no fallback. The security of the session rests on ML-KEM alone, and so does the risk.',
          x: 'An $1 key pair (FIPS 203 KeyGen from a 64-byte seed d ‖ z) and nothing else: no X25519 scalar, no fallback group in supported_groups. The session\'s confidentiality rests on Module-LWE alone, and so does the risk.',
        }],
        [/^The encapsulation key ek \((\d+) B\) goes into her first message\. The decapsulation key dk \((\d+) B\) stays with her; its last 32 bytes, z, are her answer for any ciphertext that turns out to be wrong\.$/, {
          b: 'The public encapsulation key ek ($1 B) goes into her first message. The private decapsulation key dk ($2 B) stays with her; its last 32 bytes, z, are what she answers with if a ciphertext turns out to be wrong.',
          a: 'The encapsulation key ek ($1 B) goes into her first message. The decapsulation key dk ($2 B) stays with her; its last 32 bytes, z, are her answer for any ciphertext that turns out to be wrong.',
          x: 'The encapsulation key ek ($1 B: t̂ ‖ ρ) goes into the ClientHello key_share. The decapsulation key dk ($2 B: dk_PKE ‖ ek ‖ H(ek) ‖ z) stays with her; its last 32 bytes, z, are the implicit-rejection secret, J(z ‖ c) being what Decaps returns for a ciphertext that fails re-encryption (FIPS 203 §7.3).',
        }],
        // ClientHello
        [/^supported_groups names (\S+) and nothing else: (\d+) bytes, (\d+) of them the ek\. A Queen who cannot speak ML-KEM has no group to retry with; the handshake would simply fail\.$/, {
          b: 'supported_groups names $1 and nothing else: $2 bytes, $3 of them the ek. A server without ML-KEM has no group to retry with; the handshake would simply fail.',
          a: 'supported_groups names $1 and nothing else: $2 bytes, $3 of them the ek. A server that cannot do ML-KEM has no group to retry with; the handshake would simply fail.',
          x: 'supported_groups names $1 and nothing else: $2 bytes on the wire, $3 of them the ek. A HelloRetryRequest can only name a group from that list, so a server without ML-KEM has no classical group to retry with; the handshake fails with handshake_failure.',
        }],
        // the key check
        [/^One coefficient of her ek is written as (\d+), which is q itself: it means 0, but it is not how 0 is written\. FIPS 203 §7\.2 says refuse, and draft-ietf-tls-mlkem makes that an illegal_parameter alert\.$/, {
          b: 'One coefficient of her ek is written as $1, which is q itself: it means 0, but it is not how 0 is written. FIPS 203 says refuse such a key, and draft-ietf-tls-mlkem makes that an illegal_parameter alert.',
          a: 'One coefficient of her ek is written as $1, which is q itself: it means 0, but it is not how 0 is written. FIPS 203 §7.2 says refuse, and draft-ietf-tls-mlkem makes that an illegal_parameter alert.',
          x: 'One 12-bit coefficient of t̂ in her ek is written as $1 = q: it means 0 mod q, but ByteEncode₁₂(ByteDecode₁₂(ek)) ≠ ek. FIPS 203 §7.2 says refuse, and draft-ietf-tls-mlkem makes that a fatal illegal_parameter alert.',
        }],
        [/^passed her: Encaps\nss 32 B, ct (\d+) B$/, 'ek passes: Encaps\nss 32 B, ct $1 B'],
        [/^Examines ek \(FIPS 203 §7\.2: length, modulus\), then (\S+) Encaps\(ek\) → ct, ss$/, 'Checks ek (FIPS 203 §7.2: length, modulus), then $1 Encaps(ek) → ct, ss'],
        // ServerHello
        [/^(\d+) bytes, (\d+) of them the ciphertext\. One bit of the ciphertext is flipped on its way to Alice\. Nobody has noticed yet\.$/, {
          b: '$1 bytes, $2 of them the ciphertext. One bit of the ciphertext is flipped on its way to Alice. Nobody has noticed yet.',
          a: '$1 bytes, $2 of them the ciphertext. One bit of the ciphertext is flipped on its way to Alice. Nobody has noticed yet.',
          x: '$1 bytes, $2 of them the ciphertext (the entire key_share). One bit of ct is flipped on its way to Alice; the ServerHello is plaintext and carries no integrity tag, so nothing notices yet.',
        }],
        [/^(\d+) bytes, (\d+) of them the ciphertext\. The last message anyone can read; from the next square on, everything is sealed\.$/, {
          b: '$1 bytes, $2 of them the ciphertext. The last message anyone can read; from the next message on, everything is encrypted.',
          a: '$1 bytes, $2 of them the ciphertext. The last message anyone can read; from the next message on, everything is sealed.',
          x: '$1 bytes, $2 of them the ciphertext (the entire key_share). The last plaintext handshake message; from EncryptedExtensions on, every record is AEAD-protected under the handshake traffic keys.',
        }],
        [/^A classical ServerHello would be (\d+) bytes, a hybrid one 32 bytes longer than this\. In the pure game the ciphertext is the entire key_share\.$/, 'A classical ServerHello would be $1 bytes, a hybrid one 32 bytes longer than this. In the pure handshake the ciphertext is the entire key_share.'],
        // the key schedule
        [/^handshake secret ([0-9a-f]+)…\nkeys for squares 3–7$/, 'handshake secret $1…\nhandshake traffic keys'],
        [/^The ladder does not know which group fed it\. The classical game pours in 32 bytes from X25519, the hybrid 64, the pure 32 from ML-KEM; the rungs above are identical \((\S+) here\)\. This is the one place the key exchange enters TLS\.$/, {
          b: 'The key schedule does not know which group fed it. The classical handshake pours in 32 bytes from X25519, the hybrid 64, the pure 32 from ML-KEM; everything above is identical ($1 here). This is the one place the key exchange enters TLS.',
          a: 'The key schedule does not know which group fed it. The classical handshake pours in 32 bytes from X25519, the hybrid 64, the pure 32 from ML-KEM; the rungs above are identical ($1 here). This is the one place the key exchange enters TLS.',
          x: 'The key schedule (RFC 8446 §7.1) does not know which group fed it. The classical handshake supplies 32 bytes of IKM from X25519, the hybrid 64 (ss_ML-KEM ‖ ss_X25519), the pure 32 from ML-KEM; Derive-Secret and HKDF-Expand-Label above are identical ($1 here). HKDF-Extract at the Handshake Secret is the one place the key exchange enters TLS.',
        }],
        // decapsulation
        [/^Ciphertext check \((\d+) B\): (\w+); (\S+) Decaps\(dk, ct\) → ss; re-encryption (.+?); secrets equal to the Queen's: (\w+)$/, 'Ciphertext check ($1 B): $2; $3 Decaps(dk, ct) → ss; re-encryption $4; secrets equal to Bob\'s: $5'],
        // the sealed flight
        [/^Everything the Queen says after the hellos is (\S+) under keys from the Handshake Secret\. The outer record calls itself application_data \(type 23\); the true type \(22\) is the last byte inside\. Square 4 stays empty: no CertificateRequest, so Alice will not be asked for a warrant\.$/, {
          b: 'Everything Bob sends after the hellos is encrypted with $1 under keys from the Handshake Secret. The outer record calls itself application_data (type 23); the true type (22) is the last byte inside. There is no CertificateRequest, so Alice will not be asked for a certificate.',
          a: 'Everything Bob says after the hellos is $1 under keys from the Handshake Secret. The outer record calls itself application_data (type 23); the true type (22) is the last byte inside. No CertificateRequest: Alice will not be asked for a certificate.',
          x: 'Everything Bob sends after the hellos is $1 under server_handshake_traffic_secret\'s key and iv. The outer record\'s content type is application_data (23); the true type (22) is the last byte of the TLSInnerPlaintext (RFC 8446 §5.2). No CertificateRequest: server-only authentication, so Alice will not be asked for a certificate.',
        }],
        [/^A self-signed (.+?) certificate for (\S+)\. It says who she is\. It does not, and cannot, protect the session\.$/, {
          b: 'A self-signed $1 certificate for $2. It says who Bob is. It does not, and cannot, protect the session.',
          a: 'A self-signed $1 certificate for $2. It says who he is. It does not, and cannot, protect the session.',
          x: 'A self-signed $1 certificate for $2 (X.509 v3, in a Certificate message with an empty certificate_request_context). It authenticates him. It does not, and cannot, protect the session: its key never enters the key schedule.',
        }],
        [/^The warrant proves identity, and only this evening's\. Its key never touches the key schedule\. With an ML-DSA warrant and an ML-KEM key exchange, nothing classical is left in the game at all: this is the fully post-quantum handshake\.$/, {
          b: 'The certificate proves identity, for this connection only. Its key never touches the key schedule. With an ML-DSA certificate and an ML-KEM key exchange, nothing classical is left in the handshake at all: this is the fully post-quantum handshake.',
          a: 'The certificate proves identity, and only for this connection. Its key never touches the key schedule. With an ML-DSA certificate and an ML-KEM key exchange, nothing classical is left in the handshake at all: this is the fully post-quantum handshake.',
          x: 'The certificate proves identity, and only for this connection (the CertificateVerify is over this transcript). Its key never touches the key schedule. With an ML-DSA (FIPS 204) certificate and an ML-KEM (FIPS 203) key exchange, nothing classical is left in the handshake at all: this is the fully post-quantum handshake.',
        }],
        [/^The warrant proves identity, and only this evening's\. Its key never touches the key schedule\. An (.+?) warrant is classical, and that is fine for tonight: the session is protected by the key exchange, not by the certificate\. Shor could forge this warrant one day, for a new conversation; he cannot use it to reopen this one\.$/, {
          b: 'The certificate proves identity, for this connection only. Its key never touches the key schedule. An $1 certificate is classical, and that is fine for now: the session is protected by the key exchange, not by the certificate. A quantum computer could forge this certificate one day, for a new connection; it cannot use it to reopen this one.',
          a: 'The certificate proves identity, and only for this connection. Its key never touches the key schedule. An $1 certificate is classical, and that is fine for now: the session is protected by the key exchange, not by the certificate. Shor\'s algorithm could forge this certificate one day, for a new conversation; it cannot be used to reopen this one.',
          x: 'The certificate proves identity, and only for this connection. Its key never touches the key schedule. An $1 certificate is classical, and that is fine for now: confidentiality comes from the key exchange, not from the certificate. Shor\'s algorithm could recover this key one day and forge a CertificateVerify for a new connection; it cannot reopen this recording, whose secret is ss_ML-KEM alone.',
        }],
        [/^A (.+?) signature over the transcript hash, with her certificate's key\. Proof that the warrant is hers, tonight, in this conversation\.$/, {
          b: 'A $1 signature over the transcript hash, with the certificate\'s key. Proof that the certificate is Bob\'s, now, in this connection.',
          a: 'A $1 signature over the transcript hash, with his certificate\'s key. Proof that the certificate is his, now, in this conversation.',
          x: 'A $1 signature over 64 spaces ‖ "TLS 1.3, server CertificateVerify" ‖ 0x00 ‖ Transcript-Hash(ClientHello … Certificate), with his certificate\'s key. Proof that the certificate is his, now, in this conversation.',
        }],
        // Alice reads the flight
        [/^Her server handshake key came from J\(z ‖ ct′\), the Queen's from K\. (\S+) refuses the first sealed record\. The flipped bit was caught, one square after it happened, by the one thing in the handshake that could catch it\.$/, {
          b: 'Her server handshake key came from J(z ‖ ct′), Bob\'s from K. $1 refuses the first sealed record. The flipped bit was caught, one message after it happened, by the one thing in the handshake that could catch it.',
          a: 'Her server handshake key came from J(z ‖ ct′), Bob\'s from K. $1 refuses the first sealed record. The flipped bit was caught, one record after it happened, by the one thing in the handshake that could catch it.',
          x: 'Her server handshake traffic key descends from J(z ‖ ct′), Bob\'s from K, so the $1 tag of the first sealed record fails (and her transcript hash differs too, since she hashed the ServerHello as received). The flipped bit was caught one record after it happened, by the AEAD, the one integrity check in the handshake that could catch it.',
        }],
        [/^warrant (recognised|UNKNOWN) · signature (\w+)\nFinished (\w+)$/, 'certificate $1 · signature $2\nFinished $3'],
        [/^She decrypts (\d+) messages with the server handshake key, recognises the warrant, verifies the (.+?) signature over the transcript, and recomputes the Finished\.$/, {
          b: 'She decrypts $1 messages with the server handshake key, recognises the certificate, verifies the $2 signature over the transcript, and recomputes the Finished.',
          a: 'She decrypts $1 messages with the server handshake key, recognises the certificate, verifies the $2 signature over the transcript, and recomputes the Finished.',
          x: 'She decrypts $1 handshake messages with the server handshake traffic key, matches the certificate against her pin, verifies the $2 CertificateVerify over Transcript-Hash(ClientHello … Certificate), and recomputes the Finished HMAC.',
        }],
        [/^Opens (.+?); warrant pinned: (\w+); CertificateVerify (\S+) → (\w+); Finished → (\w+)$/, 'Opens $1; certificate pinned: $2; CertificateVerify $3 → $4; Finished → $5'],
        // Alice's Finished
        [/^Finished: HMAC\(finished_key\(c_hs\), Transcript-Hash\(… the Queen's Finished\)\) → the Queen checks: (\w+)$/, 'Finished: HMAC(finished_key(c_hs), Transcript-Hash(… Bob\'s Finished)) → Bob checks: $1'],
        // the application data
        [/^“(.*)”, and the Queen answers in looking-glass writing: “(.*)”\.$/, '“$1”, and Bob answers with the text reversed: “$2”.'],
        [/^Application data under the application traffic keys\. From the Cat's side of the glass, a (\d+)-byte record each way and nothing else\.$/, {
          b: 'Application data under the application traffic keys. On the wire, Mallory sees a $1-byte record each way and nothing else.',
          a: 'Application data under the application traffic keys. From Mallory\'s side, a $1-byte record each way and nothing else.',
          x: 'Application data (content type 23 inside and out) under client_/server_application_traffic_secret_0. From Mallory\'s side, a $1-byte record each way and nothing else: length, and the 16-byte tag he cannot forge.',
        }],
        [/^This is what the whole game protects\. The teapot \((\S+)\) is the one every game uses; only the key in it came from a lattice\.$/, {
          b: 'This is what the whole handshake protects. The cipher ($1) is the one every handshake uses; only the key in it came from a lattice.',
          a: 'This is what the whole handshake protects. The AEAD ($1) is the one every handshake uses; only the key in it came from a lattice.',
          x: 'This is what the whole handshake protects. The AEAD ($1) is the same in the classical, hybrid and pure handshakes; only its traffic key descends from a lattice secret.',
        }],
        [/^Queen Alice! A pure (\S+) handshake: (\d+) bytes on the wire, every check passed\.$/, 'Complete. A pure $1 handshake: $2 bytes on the wire, every check passed.'],
        // the scenarios
        [/^shor: (OPENED|shut)\na lattice surprise: (OPENED|shut)\nboth at once: (OPENED|shut)$/, 'Shor\'s algorithm: $1\na lattice break: $2\nboth at once: $3'],
        [/^The pure recording: shor → (OPENED|shut); a lattice surprise → (OPENED|shut); both at once → (OPENED|shut)\. The classical and hybrid recordings are in the table below$/, 'The pure recording: Shor\'s algorithm → $1; a lattice break → $2; both at once → $3. The classical and hybrid recordings are in the table below'],
        [/^Three dreams, three recordings, nine answers, each tried against the real records\. The pure game is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects\. The hybrid pays 32 bytes each way and one X25519 to stay shut in every dream but the one with both\. The ML-DSA warrant kept him from forging the Queen in any dream; it opened no recording either way\.$/, {
          b: 'Three scenarios, three recordings, nine answers, each tried against the real records. The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects. The hybrid pays 32 bytes each way and one X25519 to stay shut in every scenario but the one with both. The ML-DSA certificate kept the adversary from forging Bob in any scenario; it opened no recording either way.',
          a: 'Three scenarios, three recordings, nine answers, each tried against the real records. The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects. The hybrid pays 32 bytes each way and one X25519 to stay shut in every scenario but the one with both. The ML-DSA certificate kept the adversary from forging Bob in any scenario; it opened no recording either way.',
          x: 'Three scenarios, three recordings, nine answers, each tried against the real records (the Handshake Secret rebuilt from the guessed IKM and the real hellos, then the first sealed record\'s tag). The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against a lattice break nobody expects. The hybrid pays 32 bytes each way and one X25519 scalar multiplication to stay shut in every scenario but the one with both. The ML-DSA certificate kept the adversary from forging Bob\'s CertificateVerify in any scenario; authentication opened no recording either way.',
        }],
        [/^Three dreams, three recordings, nine answers, each tried against the real records\. The pure game is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects\. The hybrid pays 32 bytes each way and one X25519 to stay shut in every dream but the one with both\. He can forge (.+?) warrants in the Shor dream, for new conversations only\.$/, {
          b: 'Three scenarios, three recordings, nine answers, each tried against the real records. The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects. The hybrid pays 32 bytes each way and one X25519 to stay shut in every scenario but the one with both. With Shor\'s algorithm the adversary can also forge $1 certificates, for new connections only.',
          a: 'Three scenarios, three recordings, nine answers, each tried against the real records. The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against the mathematical surprise nobody expects. The hybrid pays 32 bytes each way and one X25519 to stay shut in every scenario but the one with both. In the Shor scenario the adversary can forge $1 certificates, for new conversations only.',
          x: 'Three scenarios, three recordings, nine answers, each tried against the real records (the Handshake Secret rebuilt from the guessed IKM and the real hellos, then the first sealed record\'s tag). The pure handshake is the best protected against the quantum computer everyone expects, and the least protected against a lattice break nobody expects. The hybrid pays 32 bytes each way and one X25519 scalar multiplication to stay shut in every scenario but the one with both. In the Shor scenario the adversary can also recover the $1 signing key and forge certificates, for new connections only: authentication does not protect recordings.',
        }],
        [/^Shor · (.+)$/, 'Shor\'s algorithm · $1'],
        [/^A lattice surprise · (.+)$/, 'A lattice break · $1'],
        [/^Queen Alice: a pure (\S+) handshake, (\d+) bytes on the wire; shut to Shor, open only to a surprise nobody has found\.$/, 'Complete: a pure $1 handshake, $2 bytes on the wire; shut to Shor\'s algorithm, open only to a lattice break nobody has found.'],
        // errors
        [/^Something went wrong on the eighth square: Alice and the Queen derived different secrets$/, 'Something went wrong in the pure handshake: Alice and Bob derived different secrets'],
        [/^Something went wrong on the eighth square: the Queen's flight did not verify$/, 'Something went wrong in the pure handshake: Bob\'s flight did not verify'],
        [/^Something went wrong on the eighth square: the Queen could not verify Alice's Finished$/, 'Something went wrong in the pure handshake: Bob could not verify Alice\'s Finished'],
        [/^Something went wrong on the eighth square: ([\s\S]*)$/, 'Something went wrong in the pure handshake: $1'],
      ],
      names: [
        [/\bThe Red Queen's\b/g, "Bob's"], [/\bthe Red Queen's\b/g, "Bob's"], [/\bThe Red Queen\b/g, 'Bob'], [/\bthe Red Queen\b/g, 'Bob'],
        [/\bThe Queens'\b/g, "Bob's"], [/\bthe Queens'\b/g, "Bob's"], [/\bthe two Queens\b/g, 'Bob'], [/\bThe Queens\b/g, 'Bob'], [/\bthe Queens\b/g, 'Bob'],
        [/\bThe Queen's\b/g, "Bob's"], [/\bthe Queen's\b/g, "Bob's"], [/\bThe Queen\b/g, 'Bob'], [/\bthe Queen\b/g, 'Bob'],
        [/\bThe Jabberwock's\b/g, "The quantum adversary's"], [/\bthe Jabberwock's\b/g, "the quantum adversary's"], [/\bThe Jabberwock\b/g, 'The quantum adversary'], [/\bthe Jabberwock\b/g, 'the quantum adversary'],
        [/\bThe Cheshire Cat\b/g, 'Mallory'], [/\bthe Cheshire Cat\b/g, 'Mallory'], [/\bThe Cat's\b/g, "Mallory's"], [/\bthe Cat's\b/g, "Mallory's"], [/\bThe Cat\b/g, 'Mallory'], [/\bthe Cat\b/g, 'Mallory'],
        [/\bthe Eight Squares\b/g, 'the TLS 1.3 handshake tab'], [/\bQueen Alice\b/g, 'the pure ML-KEM handshake'],
        [/\bwarrants\b/g, 'certificates'], [/\bwarrant\b/g, 'certificate'], [/\bthe tea\b/g, 'the application data'], [/\bthe teapot\b/g, 'the AEAD'],
        [/\bthe lattice surprise\b/g, 'the lattice break'], [/\ba lattice surprise\b/g, 'a lattice break'], [/\bthe surprise\b/g, 'the lattice break'],
        [/\bdreams\b/g, 'scenarios'], [/\bdream\b/g, 'scenario'], [/\bgames\b/g, 'handshakes'], [/\bgame\b/g, 'handshake'], [/\bcrowned\b/g, 'complete'],
      ],
    },
  },
};

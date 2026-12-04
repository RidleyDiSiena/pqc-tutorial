// PQC Wonderland: texts for the Eight Squares (tab squares): a TLS 1.3 handshake with a hybrid group of RFC 10024. See README.md.
// Cast: Alice (the client) stays Alice; the Red Queen (the server) is Bob; the Cheshire Cat (records the wire) is Eve;
// the Jabberwock (asleep, a quantum computer later) is the quantum adversary: Eve's future quantum computer, harvest now, decrypt later.
export default {
  tabs: {
    squares: {
      actors: { 'sq-a-cat': 'hostile', 'sq-a-jabber': 'hostile' },
      static: {
        '.tab-btn[data-tab="squares"] .fun': 'Hybrid TLS 1.3 handshake',
        '#tab-squares > .lede': {
          b: 'A TLS 1.3 handshake is how a browser and a server agree on secret keys before they talk. This one follows RFC 10024 (“Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3”, August 2026, Standards Track; it was draft-ietf-tls-ecdhe-mlkem): the key exchange happens twice, once with a classical curve (X25519, P-256 or P-384) and once with ML-KEM (768 or 1024), the post-quantum method, and both secrets are mixed into the keys. If either one holds, the session stays secret. Pick the hybrid group, the cipher suite and the kind of certificate the server shows: fourteen kinds, every one TLS 1.3 uses in the wild. Eve records every byte on the wire. Press Step. Each message is explained in a line or two; set Depth to “every field” (or open any step) for every field, and “every byte” for the bytes themselves.',
          a: 'A real TLS 1.3 handshake (RFC 8446), built and run in your browser, with the hybrid key agreement of RFC 10024 (“Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3”, August 2026, Standards Track; it was draft-ietf-tls-ecdhe-mlkem). The key exchange runs twice inside one key_share, once with a classical curve (X25519, P-256 or P-384) and once with ML-KEM (768 or 1024), and the two shared secrets are concatenated and fed to the key schedule together, so the session stays confidential if either component holds. Pick the hybrid group, the cipher suite and the server\'s certificate type: fourteen kinds, every signature scheme TLS 1.3 uses in the wild. Eve records every byte on the wire. Press Step. Each message is explained in a line or two; set Depth to “every field” (or open any step) for every field, and “every byte” for the bytes themselves.',
          x: 'A real TLS 1.3 handshake (RFC 8446), built and run in your browser, with the hybrid key agreement of RFC 10024 (“Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3”, August 2026, Standards Track; it was draft-ietf-tls-ecdhe-mlkem), on the framework of RFC 9954. The key_share carries two concatenated public values, an ECDH share (X25519, P-256 or P-384) and an ML-KEM encapsulation key (768 or 1024); the server answers with its ECDH share and an ML-KEM ciphertext, and the shared secret handed to HKDF-Extract is the concatenation of the two component secrets in the group\'s wire order (ML-KEM first for X25519MLKEM768, the curve first for the NIST hybrids). The key schedule of RFC 8446 §7.1 is otherwise unchanged. Pick the hybrid group, the cipher suite and the server\'s certificate type: fourteen kinds, every signature scheme TLS 1.3 uses in the wild. Eve records every byte on the wire. Press Step. Each message is explained in a line or two; set Depth to “every field” (or open any step) for every field, including the key schedule and the record layer, and “every byte” for the bytes themselves.',
        },
        '#tab-squares .ledger > h3': 'The handshake, message by message',
        '#tab-squares .sizes > h3': 'What the post-quantum half costs',
        '#tab-squares .sizes > p': {
          b: 'Only the two Hello messages grow, because they are the only ones that carry the key exchange. Everything after them (the certificate, its signature, the Finished messages, the application data) is the same size whichever key exchange was chosen. In bytes:',
          a: 'Only the two hellos grow. Everything after them (the certificate, its signature, the Finished messages, the application data) is the same size whichever key exchange was chosen, because none of it carries the key exchange. In bytes:',
          x: 'Only the two hellos grow: the client\'s key_share carries the ML-KEM encapsulation key (1184 B for ML-KEM-768, 1568 B for ML-KEM-1024) next to the ECDH share, the server\'s the ML-KEM ciphertext (1088 or 1568 B). Everything after them (the certificate, its CertificateVerify signature, the Finished messages, the application records) is the same size whichever key exchange was chosen, because none of it carries the key exchange; a post-quantum certificate type (ML-DSA) grows the Certificate and CertificateVerify messages instead, independently of the group. In bytes:',
        },
        '#tab-squares > p.foot': 'Construction: RFC 8446 with the three cipher suites TLS 1.3 uses in the wild, TLS_AES_128_GCM_SHA256 (0x1301), TLS_AES_256_GCM_SHA384 (0x1302: SHA-384 runs the transcript, HKDF and every Finished, and the keys are 32 bytes) and TLS_CHACHA20_POLY1305_SHA256 (0x1303); the client lists all three with the chosen one first and the server takes the first it supports, as OpenSSL does. The hybrid groups are RFC 10024\'s three, built on RFC 9954\'s framework (“Hybrid Key Exchange in TLS 1.3”): X25519MLKEM768 (0x11EC, the one marked Recommended) puts ML-KEM first (the client\'s key_share is ek ‖ X25519, 1184 + 32 B; the server\'s ct ‖ X25519, 1088 + 32 B; the shared secret ss<sub>ML-KEM</sub> ‖ ss<sub>X25519</sub>, 32 + 32 B), the reverse of its name; SecP256r1MLKEM768 (0x11EB) and SecP384r1MLKEM1024 (0x11ED) put the curve first (an uncompressed point of 65 or 97 B, then ek or ct; the x coordinate of 32 or 48 B, then ss<sub>ML-KEM</sub>). Certificate types, one for every signature scheme TLS 1.3 uses: ecdsa_secp256r1_sha256 (0x0403), ecdsa_secp384r1_sha384 (0x0503), ecdsa_secp521r1_sha512 (0x0603), rsa_pss_rsae_sha256 (0x0804: an rsaEncryption key of 2048, 3072 or 4096 bits, a sha256WithRSAEncryption certificate, RSASSA-PSS with a 32-byte salt in CertificateVerify; the Python twin also signs 0x0805/0x0806 when asked), rsa_pss_pss_sha256 (0x0809: an id-RSASSA-PSS key whose SPKI parameters name SHA-256, MGF1 and a 32-byte salt per RFC 4055, in a PSS-signed certificate), ed25519 (0x0807) and ed448 (0x0808, RFC 8410 keys), and mldsa44/65/87 (0x0904/0x0905/0x0906, draft-ietf-tls-mldsa: pure ML-DSA with an empty context). Alice pins Bob\'s self-signed certificate; a real browser would build a chain to a root it trusts, and that changes nothing below. The server sends one record per handshake message so that each message is its own record; OpenSSL, for one, coalesces them.',
      },
      exact: {
        // ---- markup: title, controls, actors, board, caption ----
        'The Eight Squares': 'Hybrid TLS 1.3 handshake',
        'The Queen\'s warrant': 'Server certificate',
        'Mutual: the Queen asks for Alice\'s warrant too': 'Mutual: Bob asks for Alice\'s certificate too',
        'Wake the Jabberwock at the end': 'Run the quantum adversary at the end',
        'Client · the White Pawn': 'Client',
        'The Cheshire Cat': 'Eve',
        'On the wire · records everything': 'On the wire · records every byte',
        'The Red Queen': 'Bob',
        'The Jabberwock': 'The quantum adversary',
        'Asleep · will have a quantum computer': 'Later · Eve\'s future quantum computer',
        'the key exchange: the only squares a hybrid changes': 'the key exchange: the only messages a hybrid changes',
        '♙': '●',
        '♕': '✓',
        '“It\'s a great huge game of chess.”': 'Ready.',
        'Press Play, or Step through one move at a time.': 'Press Play, or Step through one message at a time.',
        'Press Play, or Step through one move at a time. Open any step to go down the rabbit hole.': 'Press Play, or Step through one message at a time. Open any step to go down the rabbit hole.',

        // ---- the keys ----
        'Before her first move, Alice makes two keys.': 'Before the ClientHello, Alice makes two key pairs.',

        // ---- message 1: ClientHello ----
        'Square 1. “Pawn to the second rank”: the ClientHello.': 'Message 1: the ClientHello.',
        'Alice → the Queen': 'Alice → Bob',
        'Everything here is readable by anyone on the wire, the Cat included. It has to be: nothing is agreed yet. The key_share is public-key material, so reading it is harmless. The only secret it will ever produce stays on each side.': {
          b: 'Everyone on the wire can read this message, Eve included. It has to be that way: nothing is agreed yet. The key_share holds only public keys, so reading it is harmless; the secrets they will produce never leave the two sides.',
          a: 'Everything here is readable by anyone on the wire, Eve included. It has to be: nothing is agreed yet. The key_share is public-key material, so reading it is harmless. The only secret it will ever produce stays on each side.',
          x: 'Everything here is readable by anyone on the wire, Eve included: no key is agreed yet, so the ClientHello is a plaintext handshake record (content type 22, legacy_record_version 0x0301 for the first record, RFC 8446 §5.1). The key_share is public-key material (the ML-KEM encapsulation key and the ECDH public value), so reading it is harmless; the secrets it will produce (ss_ML-KEM by decapsulation, ss_ECDH by the Diffie-Hellman computation) stay on each side.',
        },
        'SNI: which castle she wants. Still in the clear; Encrypted Client Hello would hide it': 'SNI: the server name she wants. Still in the clear; Encrypted Client Hello would hide it',
        'what she accepts in the Queen\'s CertificateVerify, ECDSA, RSA-PSS, EdDSA and ML-DSA alike. A separate choice from the key exchange': 'what she accepts in Bob\'s CertificateVerify, ECDSA, RSA-PSS, EdDSA and ML-DSA alike. A separate choice from the key exchange',

        // ---- Bob's two halves ----
        'The Red Queen answers both halves.': 'Bob answers both halves.',
        'the first group in her own list that Alice sent a key_share for': 'the first group in his own list that Alice sent a key_share for',

        // ---- message 2: ServerHello ----
        'Square 2. The ServerHello: the last message anyone can read.': 'Message 2: the ServerHello, the last message anyone can read.',
        'The Red Queen → Alice': 'Bob → Alice',
        'her 32 bytes; a HelloRetryRequest would be a special constant here': 'his 32 bytes; a HelloRetryRequest would be a special constant here',

        // ---- the key schedule ----
        'Where the whisper goes: the key schedule.': 'Where the shared secret goes: the key schedule.',
        'Alice opens both halves and climbs the same ladder.': 'Alice opens both halves and runs the same key schedule.',

        // ---- messages 3 to 7: the server's encrypted flight ----
        'Square 3. The first sealed square: EncryptedExtensions.': 'Message 3: the first encrypted message, EncryptedExtensions.',
        'An empty list tonight, but sealed all the same. From here the Cat sees record lengths and nothing else.': {
          b: 'An empty list here, but encrypted all the same. From this message on, Eve sees only how long each record is.',
          a: 'An empty list here, but encrypted all the same. From here Eve sees record lengths and nothing else.',
          x: 'An empty extension list here (two length bytes), but encrypted all the same under the server handshake traffic key. From here Eve sees record lengths, the outer content type 23 and nothing else.',
        },
        'Square 4. “And who are you?” The Queen asks for Alice\'s warrant.': 'Message 4: Bob asks for Alice\'s certificate.',
        'Mutual authentication: a CertificateRequest listing the signatures she accepts.': 'Mutual authentication: a CertificateRequest listing the signature schemes he accepts.',
        'Square 5. The Queen\'s warrant: her Certificate.': 'Message 5: Bob\'s Certificate.',
        'Encrypted in TLS 1.3, which TLS 1.2 did not do: the Cat does not learn who the server is from the certificate (he still has the SNI).': 'Encrypted in TLS 1.3, which TLS 1.2 did not do: Eve does not learn who the server is from the certificate (she still has the SNI).',
        'Square 6. The Queen signs the game so far: CertificateVerify.': 'Message 6: Bob signs the transcript so far, CertificateVerify.',
        'The signature binds her identity to both key_shares, because both are in the transcript. A man in the middle who swapped a key_share would change the hash and break the signature. Authentication happens here; confidentiality happened in square 2.': {
          b: 'The signature covers everything said so far, including both key_shares. Anyone in the middle who swapped a key_share would change the hash and break the signature. This message proves who the server is; the secrecy of the session was settled in message 2.',
          a: 'The signature binds his identity to both key_shares, because both are in the transcript. A man in the middle who swapped a key_share would change the hash and break the signature. Authentication happens here; confidentiality happened in message 2.',
          x: 'The signature (RFC 8446 §4.4.3) is over 64 spaces ‖ "TLS 1.3, server CertificateVerify" ‖ 0x00 ‖ Transcript-Hash(ClientHello … Certificate), so it binds his identity to both key_shares and to the hybrid group chosen. A man in the middle who swapped a key_share would change the hash and break the signature (EUF-CMA of the scheme). Authentication happens here; confidentiality happened in message 2, and a quantum-broken signature scheme endangers only future impersonation, not this session\'s recording.',
        },
        'Square 7. The Queen\'s Finished.': 'Message 7: Bob\'s Finished.',
        'An HMAC over the whole game so far, under a key only the two of them can have. If a single byte on the wire was changed, this will not match.': {
          b: 'A checksum (an HMAC) over everything said so far, under a key only the two of them can have. If a single byte on the wire was changed, it will not match.',
          a: 'An HMAC over the whole transcript so far, under a key only the two of them can have. If a single byte on the wire was changed, this will not match.',
          x: 'verify_data = HMAC(finished_key, Transcript-Hash(ClientHello … CertificateVerify)) with finished_key = HKDF-Expand-Label(server_handshake_traffic_secret, "finished", "", Hash.length) (RFC 8446 §4.4.4), under a key only the two of them can have. If a single byte on the wire was changed, this will not match.',
        },
        'The key confirmation. It proves she holds the same Handshake Secret, so she decapsulated and exchanged with the same shares Alice sent.': {
          b: 'Key confirmation: it proves the server derived the same keys as Alice, so it really received the key_share Alice sent and really answered it.',
          a: 'The key confirmation. It proves he holds the same Handshake Secret, so he decapsulated and exchanged with the same shares Alice sent.',
          x: 'The key confirmation (RFC 8446 §4.4.4). It proves he holds the same Handshake Secret, hence the same ss_ML-KEM ‖ ss_ECDH, so he encapsulated to the encapsulation key and exchanged with the ECDH share Alice sent, and that he saw the same transcript.',
        },

        // ---- Alice reads the flight ----
        'Alice opens the squares one by one, and every check passes.': 'Alice decrypts the messages one by one, and every check passes.',
        'Something in the Queen\'s flight does not check.': 'Something in Bob\'s flight does not check.',
        'Three separate questions: is this certificate one I trust (the warrant), does its key sign this very conversation (CertificateVerify), and do we hold the same keys (Finished)? Only the last depends on the key exchange.': {
          b: 'Three separate questions: is this a certificate I trust, does its key sign this very conversation (CertificateVerify), and do we hold the same keys (Finished)? Only the last one depends on the key exchange.',
          a: 'Three separate questions: is this certificate one I trust (the pinned certificate), does its key sign this very conversation (CertificateVerify), and do we hold the same keys (Finished)? Only the last depends on the key exchange.',
          x: 'Three separate questions: is this certificate one I trust (pinned here; a chain to a trust anchor in a browser), does its key sign this very transcript (CertificateVerify, RFC 8446 §4.4.3), and do we hold the same handshake traffic secret (Finished, §4.4.4)? Only the last depends on the key exchange; the first two are the authentication, which the hybrid group leaves untouched.',
        },
        'the warrant': 'the certificate',
        'Alice pins the Queen\'s self-signed certificate; a browser would build a chain to a root it trusts': 'Alice pins Bob\'s self-signed certificate; a browser would build a chain to a root it trusts',
        'Transcript-Hash through the Queen\'s Finished': 'Transcript-Hash through Bob\'s Finished',

        // ---- mutual authentication, Alice's side ----
        'her warrant + signature': 'her certificate + signature',
        'Alice shows her own warrant, and signs.': 'Alice sends her own certificate, and signs.',
        'The mirror image of squares 5 and 6, under her handshake key, with the client label.': 'The counterpart of messages 5 and 6, under her handshake key, with the client label.',

        // ---- message 8: Alice's Finished ----
        'crowned: application keys': 'done: application keys',
        'Square 8. Alice\'s Finished, and she is crowned.': 'Message 8: Alice\'s Finished. The handshake is complete.',
        'Square 8: the Queen rejects Alice\'s Finished.': 'Message 8: Bob rejects Alice\'s Finished.',
        'Her HMAC over the whole game, under her handshake key. The Queen checks it, and both switch to the application traffic keys. “Queen Alice!”': {
          b: 'Her HMAC over the whole handshake, under her handshake key. Bob checks it, and both sides switch to the keys that protect the real data.',
          a: 'Her HMAC over the whole transcript, under her handshake key. Bob checks it, and both switch to the application traffic keys.',
          x: 'Her HMAC over the whole transcript under finished_key(client_handshake_traffic_secret), sent under her handshake traffic key. Bob checks it, and both switch to client_ and server_application_traffic_secret_0, derived from the Master Secret with the transcript through the server Finished (RFC 8446 §7.1).',
        },
        'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0; the handshake keys are thrown away.': {
          b: 'The handshake is over. Both sides now use the application traffic keys; the handshake keys are thrown away.',
          a: 'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0; the handshake keys are thrown away.',
          x: 'The handshake is over. Both sides now use client_ and server_application_traffic_secret_0 (Derive-Secret(Master Secret, "c ap traffic" / "s ap traffic", Transcript-Hash(ClientHello … server Finished))) and the write keys and IVs expanded from them; the handshake traffic keys are thrown away.',
        },
        'through the Queen\'s Finished': 'through Bob\'s Finished',

        // ---- application data ----
        'Alice ⇄ the Red Queen': 'Alice ⇄ Bob',
        'the Queen\'s record': 'Bob\'s record',
        'The Queen\'s certificate (either game)': 'Bob\'s certificate (either key exchange)',
        'Her CertificateVerify signature (either game)': 'His CertificateVerify signature (either key exchange)',
        'A Finished message (either game)': 'A Finished message (either key exchange)',
        '“Tea for two” as a record (either game)': '“Tea for two” as a record (either key exchange)',

        // ---- the quantum adversary ----
        'The Jabberwock read the recording.': 'The quantum adversary read the recording.',
        'Years later the Jabberwock wakes, and the recording stays shut.': 'Years later, with a quantum computer, the recording stays shut.',
        'his guess at the shared secret': 'the adversary\'s guess at the shared secret',
        'Something is wrong: the Jabberwock read a hybrid recording.': 'Something is wrong: the quantum adversary read a hybrid recording.',

        // ---- errors and replay ----
      },
      patterns: [
        // ---- the keys ----
        [/^One from the classical world \((.+?)\) and one from the lattice \((.+?)\)\. She will offer both at once, before anyone asks\.$/, {
          b: 'One classical ($1) and one post-quantum ($2). She will offer both public keys in her first message, so the server can answer both at once.',
          a: 'One classical ($1) and one lattice-based ($2). She will offer both public values at once in her key_share, before anyone asks.',
          x: 'One ECDH key pair ($1) and one ML-KEM key pair ($2, FIPS 203 KeyGen from a 64-byte seed). Both public values go into one key_share entry for the hybrid group, so no HelloRetryRequest is needed.',
        }],
        [/^Two key pairs, one for each half of the hybrid\. The public halves \(the (.+?) (point|value) and the ML-KEM encapsulation key\) go into her very first message\. The private halves never leave her\.$/, {
          b: 'Two key pairs, one for each half of the hybrid. The public halves (the $1 $2 and the ML-KEM encapsulation key) go into her very first message. The private halves never leave her.',
          a: 'Two key pairs, one for each half of the hybrid. The public halves (the $1 $2 and the ML-KEM encapsulation key) go into her very first message. The private halves never leave her.',
          x: 'Two key pairs, one for each half of the hybrid. The public halves (the $1 $2 and the ML-KEM encapsulation key ek) are concatenated into one key_share entry for the hybrid group, in RFC 10024\'s wire order. The private halves (the $1 private key and the ML-KEM decapsulation key dk) never leave her; both are ephemeral, used for this handshake only, which is what gives the session forward secrecy.',
        }],
        // ---- message 1 ----
        [/^in order of preference; (\S+) is the fallback a classical Queen could pick with a HelloRetryRequest$/, 'in order of preference; $1 is the fallback a classical server could pick with a HelloRetryRequest'],
        // ---- Bob's two halves ----
        [/^She encapsulates to Alice's ML-KEM key \(a ciphertext and a secret\) and runs (.+?) against Alice's (point|value) \((a point|a value) and a second secret\)\. Two secrets, (\d+) and (\d+) bytes\. Neither ever travels\.$/, {
          b: 'He encapsulates to Alice\'s ML-KEM key (which gives a ciphertext for her and a secret for him) and runs $1 against Alice\'s $2 ($3 for her and a second secret). Two secrets, $4 and $5 bytes. Neither is ever sent.',
          a: 'He encapsulates to Alice\'s ML-KEM key (a ciphertext and a secret) and runs $1 against Alice\'s $2 ($3 and a second secret). Two secrets, $4 and $5 bytes. Neither ever travels.',
          x: 'He runs ML-KEM Encaps(ek) (FIPS 203 §7.2: a ciphertext ct and the secret ss_ML-KEM) and $1 against Alice\'s $2 (his own ephemeral $3 and the secret ss_ECDH). Two secrets, $4 and $5 bytes, concatenated in the group\'s wire order as the IKM of the Handshake Secret. Neither ever travels.',
        }],
        [/^Picks (\S+); (.+?) Encaps\(ek\) → ct, ss₁; (.+?)\(her (scalar|exponent), Alice's (point|value)\) → ss₂$/, 'Picks $1; $2 Encaps(ek) → ct, ss₁; $3(his $4, Alice\'s $5) → ss₂'],
        [/^The server never makes an ML-KEM key pair\. She encapsulates to Alice's, which is why the ML-KEM half costs Alice a (\d+)-byte key and the Queen a (\d+)-byte ciphertext\. The shared secret is (.+?), (\d+) bytes\.$/, {
          b: 'The server never makes an ML-KEM key pair of its own: it seals a fresh secret to Alice\'s public key. That is why the post-quantum half costs Alice a $1-byte key and Bob a $2-byte ciphertext. The two secrets together, $4 bytes, become the shared secret.',
          a: 'The server never makes an ML-KEM key pair. He encapsulates to Alice\'s, which is why the ML-KEM half costs Alice a $1-byte key and Bob a $2-byte ciphertext. The shared secret is $3, $4 bytes.',
          x: 'The server never makes an ML-KEM key pair: a KEM is one-way in TLS, the client sends ek and the server answers with ct (FIPS 203 Encaps, IND-CCA2). That is why the ML-KEM half costs Alice a $1-byte key and Bob a $2-byte ciphertext. The shared secret is $3, $4 bytes, concatenated in wire order (RFC 10024 §3); HKDF-Extract, not a separate combiner, does the mixing.',
        }],
        [/^(.+?)\(her (scalar|exponent), Alice's (point|value)\): secret two, (\d+) B(.*)$/, '$1(his $2, Alice\'s $3): secret two, $4 B$5'],
        // ---- message 2 ----
        [/^Her random, the suite, the group, and her half of the key_share: (\d+) bytes\. From the next square on, everything is sealed\.$/, {
          b: 'His random, the cipher suite, the group, and his half of the key_share: $1 bytes. From the next message on, everything is encrypted.',
          a: 'His random, the suite, the group, and his half of the key_share: $1 bytes. From the next message on, everything is encrypted.',
          x: 'His 32-byte random, the selected cipher suite, the selected group and his half of the key_share (ct ‖ ECDH share or the reverse), plus supported_versions = 0x0304: $1 bytes in the clear. From the next message on, everything is encrypted under the handshake traffic keys (RFC 8446 §4.1.3).',
        }],
        [/^The Cat now holds both key_shares\. From them he can compute nothing: ML-KEM hides ss₁ inside a ciphertext only Alice can open, and (.+?) hides ss₂ behind a discrete logarithm\. For now\.$/, {
          b: 'Eve now holds both key_shares, and can compute nothing from them: the ML-KEM secret is inside a ciphertext only Alice can open, and the $1 secret needs a private key she does not have. Not today, at least.',
          a: 'Eve now holds both key_shares. From them she can compute nothing: ML-KEM hides ss₁ inside a ciphertext only Alice can open, and $1 hides ss₂ behind a discrete logarithm. For now.',
          x: 'Eve now holds both key_shares. From them she can compute nothing: ss₁ is protected by the IND-CCA2 security of ML-KEM (Module-LWE), and ss₂ by the $1 discrete logarithm problem, which a large quantum computer running Shor\'s algorithm would solve. For now, both hold; later, only the first.',
        }],
        [/^(\S+): the first of Alice's list she supports; (.+?) runs the transcript and HKDF from here, (.+?) seals the records$/, '$1: the first of Alice\'s list he supports; $2 runs the transcript and HKDF from here, $3 seals the records'],
        // ---- the key schedule ----
        [/^handshake secret ([0-9a-f]+)…\nkeys for squares 3–7$/, 'handshake secret $1…\nkeys for messages 3–7'],
        [/^HKDF-Extract pours the (\d+)-byte shared secret into the Handshake Secret\. Everything protected from here on descends from it, and nothing else in the handshake does\.$/, {
          b: 'The $1-byte shared secret is turned into the Handshake Secret with HKDF. Every key used from here on comes from it, and nothing else in the handshake does.',
          a: 'HKDF-Extract turns the $1-byte shared secret into the Handshake Secret. Everything protected from here on descends from it, and nothing else in the handshake does.',
          x: 'Handshake Secret = HKDF-Extract(salt = Derive-Secret(Early Secret, "derived", ""), IKM = the $1-byte shared secret) (RFC 8446 §7.1). Every traffic secret from here on descends from it through Derive-Secret with the transcript hash, and nothing else in the handshake does.',
        }],
        [/^This is the one place the key exchange enters TLS\. The certificate never does, and the cipher suite only names the machinery \((.+?) in HKDF, (\d+)-byte (.+?) keys\)\. Break both halves of this input and you can read the session; break anything else and you cannot\.$/, {
          b: 'This is the one place the key exchange enters TLS. The certificate never does, and the cipher suite only names the tools ($1 for HKDF, $2-byte $3 keys). Break both halves of this input and you can read the session; break anything else and you cannot.',
          a: 'This is the one place the key exchange enters TLS. The certificate never does, and the cipher suite only names the machinery ($1 in HKDF, $2-byte $3 keys). Break both halves of this input and you can read the session; break anything else and you cannot.',
          x: 'This is the one place the key exchange enters TLS: the IKM of the second HKDF-Extract. The certificate never does, and the cipher suite only names the machinery ($1 in HKDF and the transcript hash, $2-byte $3 keys). Break both halves of this input (recover ss_ML-KEM and ss_ECDH) and you can derive every traffic secret of this session; break anything else, the signature scheme included, and you cannot.',
        }],
        [/^HKDF-Extract\(salt 0, IKM 0\): no pre-shared key tonight, so zeros\. The same (\d+) bytes in every such handshake \(RFC 8448 has it too, for SHA-256\)$/, 'HKDF-Extract(salt 0, IKM 0): no pre-shared key here, so zeros. The same $1 bytes in every such handshake (RFC 8448 has it too, for SHA-256)'],
        [/^RFC 8446 §7\.1\. The ladder has three rungs \(Early, Handshake, Master\); only the second takes the key exchange as input\. The classical and the pure-KEM games climb the same ladder with (\d+) or 32 bytes instead of (\d+)\.$/, 'RFC 8446 §7.1. The schedule has three stages (Early, Handshake, Master); only the second takes the key exchange as input. A classical and a pure-ML-KEM handshake run the same schedule with $1 or 32 bytes instead of $2.'],
        // ---- Alice opens both halves ----
        [/^Decaps\(dk, ct\) gives her ss₁; (.+?)\(her (scalar|exponent), the Queen's (point|value)\) gives her ss₂\. Same (\d+) bytes, same Handshake Secret, same keys, and nothing secret crossed the table\.$/, {
          b: 'Decapsulating the ciphertext with her private key gives her the first secret; $1 with Bob\'s $3 gives her the second. The same $4 bytes as Bob, so the same keys, and nothing secret was ever sent.',
          a: 'Decaps(dk, ct) gives her ss₁; $1(her $2, Bob\'s $3) gives her ss₂. Same $4 bytes, same Handshake Secret, same keys, and nothing secret crossed the wire.',
          x: 'ML-KEM Decaps(dk, ct) (FIPS 203 §7.3, with implicit rejection) gives her ss₁; $1(her $2, Bob\'s $3) gives her ss₂. The same $4-byte IKM, so the same Handshake Secret and the same traffic secrets, and nothing secret crossed the wire.',
        }],
        [/^(.+?) Decaps\(dk, ct\) → ss₁; (.+?) → ss₂; the same key schedule → equal to the Queen's: (true|false)$/, '$1 Decaps(dk, ct) → ss₁; $2 → ss₂; the same key schedule → equal to Bob\'s: $3'],
        [/^Two independent routes to the same place\. The Cat has ek, ct and both (.+?) (points|values): every public value, none of the secrets\.$/, {
          b: 'Two independent routes to the same keys. Eve has ek, ct and both $1 $2: every public value, none of the secrets.',
          a: 'Two independent routes to the same place. Eve has ek, ct and both $1 $2: every public value, none of the secrets.',
          x: 'Two independent routes to the same IKM. Eve has ek, ct and both $1 $2: every public value, none of the secrets. Recovering the IKM means solving both the Module-LWE instance behind ML-KEM and the $1 discrete logarithm.',
        }],
        [/^(the first|the last) (\d+) bytes of her key_share$/, '$1 $2 bytes of his key_share'],
        [/^(.+?)\(her (scalar|exponent), the Queen's (\d+)-byte (point|value)\)$/, '$1(her $2, Bob\'s $3-byte $4)'],
        [/^equal to the Queen's: (true|false)$/, 'equal to Bob\'s: $1'],
        // ---- the encrypted flight ----
        [/^content_type 23 \(application_data, the disguise every protected record wears\), legacy_record_version (0x[0-9a-f]+), length (\d+)$/, 'content_type 23 (application_data: the outer type of every protected record), legacy_record_version $1, length $2'],
        [/^Everything the Queen says after the hellos is (.+?) under keys from the Handshake Secret\. The outer record calls itself application_data \(type 23\); the true type \(22\) is the last byte inside\.$/, {
          b: 'Everything Bob sends after the hellos is encrypted with $1 under keys from the Handshake Secret. The outer record calls itself application_data (type 23); the true type (22, handshake) is the last byte inside.',
          a: 'Everything Bob says after the hellos is $1 under keys from the Handshake Secret. The outer record calls itself application_data (type 23); the true type (22) is the last byte inside.',
          x: 'Everything Bob says after the hellos is $1 under server_handshake_traffic_secret\'s key and IV (RFC 8446 §5.2: nonce = IV XOR sequence number, AAD = the 5-byte header). The outer record calls itself application_data (type 23); the true type (22) is the last byte of TLSInnerPlaintext.',
        }],
        [/^A self-signed (.+?) certificate for (\S+)\. It says who she is\. It does not, and cannot, protect the session\.$/, {
          b: 'A self-signed $1 certificate for $2. It says who the server is. It does not, and cannot, protect the secrecy of the session.',
          a: 'A self-signed $1 certificate for $2. It says who he is. It does not, and cannot, protect the session.',
          x: 'A self-signed $1 certificate for $2 (X.509 v3, built with the page\'s DER encoder). It says who he is. It does not, and cannot, protect the session: its key signs the transcript and never enters the key schedule.',
        }],
        [/^The warrant proves identity, and only this evening's\. Forge it next year and you can pretend to be the Queen next year; you still cannot open tonight's tea\. Its key never touches the key schedule\. An (.+?) warrant is classical, and that is fine for tonight: the session is protected by the key exchange, not by the certificate\.$/, {
          b: 'The certificate proves identity, and only for this conversation. Forge it next year and you can pretend to be Bob next year; you still cannot read today\'s recording. Its key never enters the key schedule. An $1 certificate is classical, and that is fine here: the session is protected by the key exchange, not by the certificate.',
          a: 'The certificate proves identity, and only for this handshake. Forge it next year and you can impersonate Bob next year; you still cannot decrypt this session\'s recording. Its key never touches the key schedule. An $1 certificate is classical, and that is fine here: the session is protected by the key exchange, not by the certificate.',
          x: 'The certificate proves identity, and only for this handshake: the signature it authorises is over this transcript. Forge it next year (a quantum computer against $1) and you can impersonate Bob next year; you still cannot decrypt this session\'s recording, because the key exchange, not the certificate, protects it. Its key never touches the key schedule. An $1 certificate is classical, which is why migrating the key exchange first (hybrid now, signatures later) is the usual order.',
        }],
        [/^The warrant proves identity, and only this evening's\. Forge it next year and you can pretend to be the Queen next year; you still cannot open tonight's tea\. Its key never touches the key schedule\. An ML-DSA warrant protects against a future forger; the ML-KEM half above protects the recording\.$/, {
          b: 'The certificate proves identity, and only for this conversation. Forge it next year and you can pretend to be Bob next year; you still cannot read today\'s recording. Its key never enters the key schedule. An ML-DSA certificate protects against a future forger; the ML-KEM half above protects the recording.',
          a: 'The certificate proves identity, and only for this handshake. Forge it next year and you can impersonate Bob next year; you still cannot decrypt this session\'s recording. Its key never touches the key schedule. An ML-DSA certificate protects against a future forger; the ML-KEM half above protects the recording.',
          x: 'The certificate proves identity, and only for this handshake: the signature it authorises is over this transcript. Forge it next year and you can impersonate Bob next year; you still cannot decrypt this session\'s recording, because the key exchange, not the certificate, protects it. Its key never touches the key schedule. An ML-DSA certificate (FIPS 204, draft-ietf-tls-mldsa) protects against a future forger with a quantum computer; the ML-KEM half above protects the recording.',
        }],
        [/^A (.+?) signature over the transcript hash, with her certificate's key\. Proof that the warrant is hers, tonight, in this conversation\.$/, {
          b: 'A $1 signature over everything said so far, made with the private key that belongs to his certificate. It proves the certificate is really his, here, in this conversation.',
          a: 'A $1 signature over the transcript hash, with his certificate\'s key. Proof that the certificate is his, now, in this conversation.',
          x: 'A $1 signature over 64 spaces ‖ "TLS 1.3, server CertificateVerify" ‖ 0x00 ‖ Transcript-Hash(ClientHello … Certificate), with the private key of his certificate (RFC 8446 §4.4.3). Proof of possession, bound to this transcript.',
        }],
        [/^An (.+?) signature is (\d+) bytes where ECDSA P-256 takes about 72: the price of a post-quantum warrant is paid here, once per handshake\.$/, 'An $1 signature is $2 bytes where ECDSA P-256 takes about 72: the price of a post-quantum certificate is paid here, once per handshake.'],
        // ---- Alice reads the flight ----
        [/^warrant (recognised|UNKNOWN) · signature (true|false)\nFinished (true|false)$/, 'certificate $1 · signature $2\nFinished $3'],
        [/^She decrypts (\d+) messages with the server handshake key, recognises the warrant, verifies the (.+?) signature over the transcript, and recomputes the Finished\.$/, {
          b: 'She decrypts $1 messages with the server handshake key, recognises the certificate, checks the $2 signature over everything said so far, and recomputes the Finished.',
          a: 'She decrypts $1 messages with the server handshake key, recognises the certificate, verifies the $2 signature over the transcript, and recomputes the Finished.',
          x: 'She decrypts $1 messages with server_handshake_traffic_secret\'s key, compares the certificate with the one she pins, verifies the $2 signature over the CertificateVerify content, and recomputes verify_data for the server Finished with her own finished_key(s_hs).',
        }],
        [/^Opens (.+?); warrant pinned: (true|false); CertificateVerify (\S+) → (true|false); Finished → (true|false)$/, 'Decrypts $1; certificate pinned: $2; CertificateVerify $3 → $4; Finished → $5'],
        // ---- message 8 ----
        [/^Alice's Finished (checks|FAILS)\nand her warrant$/, 'Alice\'s Finished $1\nand her certificate'],
        [/^Finished: HMAC\(finished_key\(c_hs\), Transcript-Hash\(… her CertificateVerify\)\) → the Queen checks: (true|false)$/, 'Finished: HMAC(finished_key(c_hs), Transcript-Hash(… her CertificateVerify)) → Bob checks: $1'],
        [/^Finished: HMAC\(finished_key\(c_hs\), Transcript-Hash\(… the Queen's Finished\)\) → the Queen checks: (true|false)$/, 'Finished: HMAC(finished_key(c_hs), Transcript-Hash(… Bob\'s Finished)) → Bob checks: $1'],
        // ---- application data ----
        [/^“(.+?)”, and the Queen answers in looking-glass writing: “(.+?)”\.$/, '“$1”, and Bob answers with it reversed: “$2”.'],
        [/^Application data under the application traffic keys\. From the Cat's side of the glass, a (\d+)-byte record each way and nothing else\.$/, {
          b: 'Real data under the application traffic keys. Eve, on the wire, sees a $1-byte record each way and nothing else.',
          a: 'Application data under the application traffic keys. On the wire, Eve sees a $1-byte record each way and nothing else.',
          x: 'Application data (content type 23 inside and outside) under the keys expanded from client_ and server_application_traffic_secret_0. On the wire, Eve sees a $1-byte record each way (5-byte header, 11 bytes of plaintext, 1 byte of inner type, 16-byte tag) and nothing else.',
        }],
        [/^This is what the whole game protects\. The teapot \((.+?)\) is the same one a classical handshake would use; only the key in it came from a hybrid\.$/, {
          b: 'This is what the whole handshake protects. The cipher ($1) is the same one a classical handshake would use; only the key inside it came from a hybrid key exchange.',
          a: 'This is what the whole handshake protects. The AEAD ($1) is the same one a classical handshake would use; only the key in it came from a hybrid.',
          x: 'This is what the whole handshake protects. The AEAD ($1) and the record layer are the same a classical handshake would use; only the traffic secret, and so the key and IV, descend from a hybrid shared secret. The hybrid changes nothing after the key schedule.',
        }],
        [/^Every byte: the Queen's record \((\d+) B\)$/, 'Every byte: Bob\'s record ($1 B)'],
        [/^Queen Alice! A hybrid handshake: (\d+) bytes on the wire, every check passed\.$/, 'Handshake complete. A hybrid handshake: $1 bytes on the wire, every check passed.'],
        // ---- the quantum adversary ----
        [/^handed the recording\s+to the Jabberwock$/, 'handed the recording\nto the quantum adversary'],   // a holds text with a real newline inside
        [/^He breaks (.+?) from the two public (points|values) \(his quantum computer, played here by the Queen's own (scalar|exponent)\)\. He still has no ML-KEM secret, so his Handshake Secret is wrong, and (.+?) refuses every record\.$/, {
          b: 'With a quantum computer she breaks $1 from the two public $2 (simulated here by handing her Bob\'s own $3). She still has no ML-KEM secret, so her Handshake Secret is wrong, and $4 refuses every record.',
          a: 'She breaks $1 from the two public $2 (her quantum computer, simulated here with Bob\'s own $3). She still has no ML-KEM secret, so her Handshake Secret is wrong, and $4 refuses every record.',
          x: 'She solves the $1 discrete logarithm from the two public $2 (Shor\'s algorithm, simulated here with Bob\'s own $3). No known algorithm, quantum or classical, recovers ss_ML-KEM from ek and ct, so her IKM is wrong, her Handshake Secret is wrong, and $4 rejects every record on its tag.',
        }],
        [/^Replays the Cat's recording: ss_(\S+) recovered, ss_ML-KEM missing → wrong Handshake Secret → the Certificate record (OPENED|fails its tag); the tea stays in the pot$/, 'Replays Eve\'s recording: ss_$1 recovered, ss_ML-KEM missing → wrong Handshake Secret → the Certificate record $2; the application data stays encrypted'],
        [/^Harvest now, decrypt later, defeated by the one square that changed\. Note what did not matter: the certificate \(he can forge (.+?) now, but only for new conversations\) and the cipher suite \((.+?) was never the weak point\)\.$/, {
          b: 'Harvest now, decrypt later, defeated by the one message that changed: the key exchange. Note what did not matter: the certificate (she can forge $1 now, but only for new conversations) and the cipher suite ($2 was never the weak point).',
          a: 'Harvest now, decrypt later, defeated by the one part that changed: the key exchange. Note what did not matter: the certificate (she can forge $1 now, but only for new conversations) and the cipher suite ($2 was never the weak point).',
          x: 'Harvest now, decrypt later, defeated by the one input that changed: the IKM of the Handshake Secret now contains ss_ML-KEM. Note what did not matter: the certificate (she can forge $1 now, but a forged signature only lets her impersonate in new handshakes) and the cipher suite ($2 was never the weak point; Grover halves symmetric security at most).',
        }],
        [/^If the key_share had been (.+?) alone, his Handshake Secret would have been right and every record would open: that is the classical game on the Looking-Glass House tab\.$/, 'If the key_share had been $1 alone, her Handshake Secret would have been right and every record would open: that is the classical handshake on the comparison tab (classical ⇄ hybrid ⇄ pure).'],
        [/^Queen Alice, and the recording stays shut: (\d+) bytes on the wire, (.+?) broken, ML-KEM held\.$/, 'Handshake complete, and the recording stays shut: $1 bytes on the wire, $2 broken, ML-KEM held.'],
        // ---- errors and replay ----
        // the error prefix and the message are concatenated by the script, so these are patterns, the three known messages first
        [/^Something went wrong on the board: Alice and the Queen derived different secrets$/, 'Something went wrong in the handshake: Alice and Bob derived different secrets'],
        [/^Something went wrong on the board: the Queen's flight did not verify$/, 'Something went wrong in the handshake: Bob\'s flight did not verify'],
        [/^Something went wrong on the board: the Queen could not verify Alice's flight$/, 'Something went wrong in the handshake: Bob could not verify Alice\'s flight'],
        [/^Something went wrong on the board: (.*)$/, 'Something went wrong in the handshake: $1'],
        [/^Replay of “The Eight Squares \(browser\)”: (.*)$/, 'Replay of “Hybrid TLS 1.3 handshake (browser)”: $1'],
      ],
      names: [
        [/\bThe Red Queen's\b/g, "Bob's"], [/\bthe Red Queen's\b/g, "Bob's"], [/\bThe Red Queen\b/g, 'Bob'], [/\bthe Red Queen\b/g, 'Bob'],
        [/\bThe Queen's\b/g, "Bob's"], [/\bthe Queen's\b/g, "Bob's"], [/\bThe Queen\b/g, 'Bob'], [/\bthe Queen\b/g, 'Bob'],
        [/\bThe Cheshire Cat's\b/g, "Eve's"], [/\bthe Cheshire Cat's\b/g, "Eve's"], [/\bThe Cheshire Cat\b/g, 'Eve'], [/\bthe Cheshire Cat\b/g, 'Eve'],
        [/\bThe Cat's\b/g, "Eve's"], [/\bthe Cat's\b/g, "Eve's"], [/\bThe Cat\b/g, 'Eve'], [/\bthe Cat\b/g, 'Eve'],
        [/\bThe Jabberwock's\b/g, "The quantum adversary's"], [/\bthe Jabberwock's\b/g, "the quantum adversary's"], [/\bThe Jabberwock\b/g, 'The quantum adversary'], [/\bthe Jabberwock\b/g, 'the quantum adversary'],
        [/\bthe White Pawn\b/g, 'the client'], [/\bLooking-Glass House\b/g, 'the comparison tab'],
        [/\bWarrants\b/g, 'Certificates'], [/\bwarrants\b/g, 'certificates'], [/\bWarrant\b/g, 'Certificate'], [/\bwarrant\b/g, 'certificate'],
        [/\bSquares (\d)–(\d)\b/g, 'Messages $1–$2'], [/\bsquares (\d)–(\d)\b/g, 'messages $1–$2'], [/\bSquare (\d)\b/g, 'Message $1'], [/\bsquare (\d)\b/g, 'message $1'],
        [/\bthe eighth square\b/g, 'the last message'], [/\bthe board\b/g, 'the handshake'], [/\bthe game\b/g, 'the handshake'],
        [/\bcrowned\b/g, 'complete'],
      ],
    },
  },
};

module aptotagger_v2::aptotagger_v2 {

    use std::signer;
    use std::vector;
    use std::timestamp;
    use aptos_std::event;
    use aptos_framework::account;



    struct TaggedTxn has copy, drop, store {
        amount: u64,
        to: address,
        tag: vector<u8>,
        timestamp: u64,
    }

    struct TaggedTxnEvent has copy, drop, store {
        amount: u64,
        to: address,
        tag: vector<u8>,
        timestamp: u64,
    }

    struct TagStore has key {
        txns: vector<TaggedTxn>,
        event_handle: event::EventHandle<TaggedTxnEvent>,
    }

    public entry fun init(account: &signer) {
        let handle = account::new_event_handle<TaggedTxnEvent>(account);
        move_to(account, TagStore {
           txns: vector::empty<TaggedTxn>(),
           event_handle: handle,
        });
    }



    public entry fun log_txn(
        account: &signer,
        to: address,
        amount: u64,
        tag: vector<u8>
    ) acquires TagStore {
        let store = borrow_global_mut<TagStore>(signer::address_of(account));
        let txn = TaggedTxn {
            amount,
            to,
            tag,
            timestamp: timestamp::now_seconds(),
        };
        vector::push_back(&mut store.txns, txn);

        event::emit_event(&mut store.event_handle, TaggedTxnEvent {
            amount,
            to,
            tag,
            timestamp: timestamp::now_seconds(),
        });
    }

    public fun get_all(account: address): vector<TaggedTxn> acquires TagStore {
      let store = borrow_global<TagStore>(account);
      let original = &store.txns;
      let cloned_txns = vector::empty<TaggedTxn>();
      let i = 0;
      let len = vector::length(original);
      while (i < len) {
         let item = vector::borrow(original, i);
         vector::push_back(&mut cloned_txns, *item);
         i = i + 1;
        };
        cloned_txns
    }

}

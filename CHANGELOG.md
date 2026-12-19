# Changelog

## [0.205.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.204.0...v0.205.0) (2026-12-19)


### Features

* **api:** api update ([2dcfeca](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2dcfeca74be738273de531609ca1a2811a7a9590))
* **api:** api update ([ecc3c86](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ecc3c86b5c89f85f3ed52bcf29ae5ff0bd1c711d))
* **api:** api update ([a635b94](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a635b9466620cf0c255081f624073a5a1dbf4700))

## [0.204.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.203.0...v0.204.0) (2026-12-17)

### Documentation

The TypeScript comments now explain how asset exclusions affect automatic backups. The SDK methods, parameters and runtime behavior are unchanged. ([6a0956d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6a0956d55aed7a08c4fb938fe410bba0c9716642))

* **Permanent deletion** — Gumnut may retain the original file’s SHA-256 checksum and removal reason so backups can skip identical files. The exclusion lasts until the original is added back or the library is permanently deleted.
* **Moves** — Moving an original may leave an exclusion in the source library and clears any matching exclusion in the destination.
* **Checks and uploads** — `client.assets.checkExistence()` returns matching asset exclusions for SHA-256 checks. With `respect_exclusions: true`, `client.assets.create()` raises `Gumnut.ConflictError` (HTTP 409) when the original matches an exclusion in the destination library. For an intentional upload, omit the flag or pass `false` to clear the exclusion on success.

## [0.203.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.202.0...v0.203.0) (2026-12-17)

### Features

* **assets:** `client.assets.checkExistence({ library_id, checksums })` now returns matching asset exclusions in the optional `exclusions` list alongside `assets`. Match each exclusion by its base64-encoded SHA-256 `checksum`, regardless of order. Only the library owner receives the optional `reason` (`'moved_out'` or `'deleted'`). An empty list means no exclusions matched. A missing field means exclusions were unchecked, as with SHA-1 and device ID lookups or older servers. ([3a7c455](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3a7c4552b6ec898a0bf0b2e634ead8a217c82efb))
* **assets:** pass `respect_exclusions: true` to `client.assets.create()` for automatic backups. The API can still reject a file removed after the existence check. Skip the file without retrying when you catch a `Gumnut.ConflictError` (HTTP 409) with `error.code === 'backup_excluded'`. Other conflicts can have different causes. Omit the flag or pass `false` for an intentional upload that adds the original back and clears its exclusion on success. ([8812130](https://github.com/gumnut-ai/photos-sdk-typescript/commit/88121307332457f6187326f3742265d6133392ed))

### Documentation

* **assets:** the comments for `move()`, `trash()`, `delete()`, `deleteList()` and `emptyTrash()` explain how removals affect automatic backup. Moving an original out or permanently deleting it creates an exclusion. Moving it back clears the matching exclusion. Assets still in Trash appear in `assets` on existence checks. ([8812130](https://github.com/gumnut-ai/photos-sdk-typescript/commit/88121307332457f6187326f3742265d6133392ed))

### Chores

* **tests:** the local mock server now uses Steady CLI 0.22.2. ([2edc31f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2edc31ff8ec3b4947a3a27fcdb90709b269295fe))

## [0.202.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.201.0...v0.202.0) (2026-12-11)

### Documentation

* **assets:** the `album_id` docstring of `client.assets.create()` now says that in a first-party Gumnut app session, an album Contributor or Collaborator can upload into the album without write access to its library, and that `library_id` must then name the album's library. ([7991b1c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7991b1c1d1ee308a9dad8aa09f69cddbe6f85478))

### API behavior

These come from the API, not this release, and apply to every SDK version:

* Uploading into an album through `client.assets.create()` with an API key or delegated OAuth token is unchanged: it still needs write access to the album's library.

## [0.201.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.200.0...v0.201.0) (2026-12-10)

### ⚠ BREAKING CHANGES

* **assets, search:** the `contributor_ids` parameter, added in 0.200.0, is removed from `client.assets.list()`, `client.assets.counts()`, `client.assets.clusterByGeo()`, `client.search.search()` and `client.search.searchAssets()`. Use the new singular `contributor_id` instead (see Features): an asset has one uploader, so the filter takes one user ID, like `album_id`. TypeScript now reports passing `contributor_ids` as a type error. ([e027f34](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e027f34d84aa7d9f078b75fdeb0692bd9ab8f732))
* **people, assets:** `PersonResponse.is_favorite` is now `boolean | null`, and `FileDataResponse.device_id` and `FileDataResponse.device_asset_id` are now `string | null`. They are `null` for a caller who reaches the person or asset only through a shared album (in the Gumnut app, a `guest` library). Type checkers flag code that uses them without checking for `null`. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))

### Features

* **albums:** new `client.albums.link` methods manage an album's shared link. `retrieve()` returns the link: anyone who can read the album gets it while it is on and unexpired, and people who manage the album's sharing get it in any state, with its `settings`. `create()` creates it (on, adding photos allowed, no expiry), or returns the existing link unchanged. `update()` turns it on or off with `link_enabled`, allows adding photos with `add_photos_enabled`, and sets or removes `expires_at`; turning it off and on keeps its URL. `reset()` gives it a new URL: the old one stops working at once, and people who already joined keep their access. `preview()` and `join()` take the `secret` from the link's URL fragment: `preview()` returns the album, its library and the role joining would give, and `join()` admits the caller, or returns their unchanged access, so retrying is safe. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **albums:** new `client.albums.members` methods manage who has joined an album. `list()`, for people who manage the album's sharing, returns each member's album `role`, its `role_source`, their `library_role` and the number of live photos and videos they added, as an `AlbumMemberResponsesCursorPage` that pages on `starting_after_id`, so `for await` iterates every member. `update(userID, { album_id, role_source, role })` sets a member's role by hand (`role_source: 'manual'` with a `role`), or sets it back to following the link (`role_source: 'link'`). `remove(userID, { album_id })` ends a member's access; pass `reset_link: true` to also give the link a new URL, since a removed member could otherwise rejoin with it. `leave()` ends the caller's own membership, and `stopSharing()` removes every member, turns the link off and gives it a new URL in one step. Removing or leaving again changes nothing, and none of these change anyone's library access. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **albums:** the `client.albums.link` and `client.albums.members` methods need a first-party Gumnut app session. API keys and delegated OAuth access tokens can't call them: the API rejects them with 403, which the SDK throws as `PermissionDeniedError`. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **assets, search:** `client.assets.list()`, `client.assets.counts()`, `client.assets.clusterByGeo()`, `client.search.search()` and `client.search.searchAssets()` take a new optional `contributor_id` parameter that returns only assets uploaded by that user. Pass an asset's `contributor_id` or the `id` of a `client.contributors.list()` entry, not a name; an ID that matches no contributor returns no assets. ([e027f34](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e027f34d84aa7d9f078b75fdeb0692bd9ab8f732))

### Documentation

* **people:** the `client.people.list()` `album_id` doc comment now says that each person's `asset_count`, and the `asset_count_*` sorts, count only the album's photos (see API behavior below). ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **people:** the `PersonResponse.is_hidden` and `PersonResponse.thumbnail_face_id` doc comments describe what a caller who reaches people only through a shared album gets: hidden people are never returned to them, and `thumbnail_face_id` is `null` unless that face is on a photo in the album being listed. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **albums:** the `AlbumResponse.role` doc comment now says that in the Gumnut app, a role the caller holds on the album alone can raise it when fetching an album, not only when listing albums. ([6121589](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6121589d02f9b11c52ba0fb8e972f89fc47c1e12))
* **contributors:** the `client.contributors.list()` doc comment now says to pass an entry's `id` as `contributor_id`, and the `client.search.search()` `query` doc comment says to filter by uploader with `contributor_id` rather than in the query text. ([e027f34](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e027f34d84aa7d9f078b75fdeb0692bd9ab8f732))

### API behavior

These come from the API, not this release, and apply to every SDK version:

* `client.people.list()` with `album_id` now counts only that album's photos in each person's `asset_count` and in the `asset_count_*` sorts, for every caller.
* In the Gumnut app, someone who joined a shared album but has no access to its library can now read that album's photos, people and contributors. They get the narrowed values described above.
* The API no longer accepts `contributor_ids`. Upgrade to this release and pass `contributor_id` instead.

## [0.200.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.199.0...v0.200.0) (2026-12-09)

### ⚠ BREAKING CHANGES

* **libraries:** `LibraryResponse.asset_count` and `LibraryResponse.storage_used_bytes` are now `number | null` and are `null` for a `guest` library, and `LibraryResponse.role` can now be `'guest'`. Type checkers flag code that uses either count without checking for `null`, or that handles only the `owner`, `viewer` and `collaborator` roles. A `guest` entry is a library the caller reaches only through albums they joined, and only the Gumnut app's own sessions get one: API keys, OAuth tokens and MCP never do, so their responses keep the old values. ([fce68c8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fce68c89001ebd40a7b5a96b60650c2562730a09))
* **albums:** `AlbumResponse` has a new required `role` field (see Features), so a mock or stub that builds an `AlbumResponse` now needs it. ([fce68c8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fce68c89001ebd40a7b5a96b60650c2562730a09))

### Features

* **contributors:** new `client.contributors.list()` lists the users who uploaded a library's live assets, or, with `album_id`, the live assets in one album. Each `ContributorResponse` has `id`, `display_name` (`null` when no display name is available) and `asset_count`, the number of those assets the user uploaded. Results are ordered by `asset_count`, highest first, and include only active accounts with live uploads in that scope. It returns a `ContributorResponsesCursorPage` that pages on `starting_after_id` with `limit` from 1 to 200 (default 20), like `client.people.list()`, so `for await` iterates every contributor. Use it to show a name for an asset's `contributor_id` and to offer a contributor filter. ([9bb6e55](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9bb6e55d64a75390e1ba7ad7bbd37360a91ca0ed))
* **assets:** `AssetResponse` has a new optional `contributor_id` field, the ID of the user who uploaded the asset. It is `null` when no uploader is recorded: the asset predates upload attribution, or the uploader's user record was removed. A deleted account is deactivated and keeps its ID. Look up display names with `client.contributors.list()`; an ID with no entry there has no display name to show. ([1d9db4e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1d9db4e951a38db59290122061a4995ec3aee48f))
* **assets:** `client.assets.list()`, `client.assets.counts()`, `client.assets.clusterByGeo()`, `client.search.search()` and `client.search.searchAssets()` take a new optional `contributor_ids` parameter that returns only assets uploaded by any of the given users. Pass an asset's `contributor_id` or the `id` of a `client.contributors.list()` entry; an ID that matches no contributor adds no assets. It accepts up to 200 IDs and narrows results together with the other filters, such as album and person. ([1d9db4e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1d9db4e951a38db59290122061a4995ec3aee48f))
* **assets:** `client.assets.create()` takes a new optional `album_id` parameter that uploads straight into an album. The album must be live and in the upload's library, or the call throws `NotFoundError` (404) and nothing is stored. When the call succeeds, the asset is in that album, including when the upload deduplicates to an existing asset. The response is unchanged and does not say whether the asset was newly added to the album or already in it. ([9207356](https://github.com/gumnut-ai/photos-sdk-typescript/commit/92073568f89b3756ff7a14736ed2010921415621))
* **albums:** `AlbumResponse` has a new `role` field, the caller's role in the album: `owner`, `collaborator`, `contributor` or `viewer`. For a library member it is at least their library role; in the Gumnut app, a role they hold on the album alone can raise it when listing albums. ([fce68c8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fce68c89001ebd40a7b5a96b60650c2562730a09))
* **libraries:** `LibraryResponse` has a new `joined_album_count` field: for a `guest` library, the number of albums the caller joined in it, and `null` for every other role. ([fce68c8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fce68c89001ebd40a7b5a96b60650c2562730a09))

### Documentation

* **albums:** the `AlbumResponse.asset_count` doc comment now says it counts only live assets and excludes assets in trash, as described under API behavior below. ([9f90059](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9f900596478e57b61533e8e802335dedab8c40da))
* **users:** the `UserResponse.face_detection_preference` doc comment now describes the opt-in rule under API behavior below. The field itself is unchanged. ([502c43a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/502c43aae06ce4f5e19c6ad58d2814232b856be1))
* **libraries:** the `client.libraries.list()` and `client.albums.list()` doc comments describe guest libraries in the Gumnut app: the library list ends with a `guest` entry for each library the user reaches only through albums they joined, and `client.albums.list()` on one lists only the live albums they joined, so `state: 'trashed'` lists none. ([fce68c8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fce68c89001ebd40a7b5a96b60650c2562730a09))
* **search:** the `client.search.search()` `query` doc comment now says to filter by uploader with `contributor_ids` rather than in the query text. ([8d624c4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8d624c47d7d8e5d5820bd1f2066a2376b4bb5138))
* **assets, search:** the `person_ids` doc comments say the 200-ID limit counts repeated and comma-delimited values together, and the search methods now state the limit too (see API behavior below). ([33f3ce2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/33f3ce2bd50421b8f707bee218921eb0b9898053))

### API behavior

These come from the API, not this release, and apply to every SDK version:

* `AlbumResponse.asset_count` now counts only the album's live assets. It goes down when a member is moved to trash and back up when it is restored; an album whose only assets are in trash reports 0.
* `client.assets.create()` now looks for a duplicate before checking storage caps. Re-uploading a file whose bytes already exist in the target library returns the existing asset with 200 even when the library owner or the library is at its storage cap, so a retry of an upload that already reached the server succeeds. Any other upload at a storage cap is still refused with 507.
* Automatic face detection now needs an explicit on preference. While `UserResponse.face_detection_preference` is `null` (not chosen yet), new photos are no longer detected automatically; it is also subject to regional availability. Existing faces and manual tagging are unaffected, and turning detection on later does not go back over photos skipped in the meantime.
* `client.search.search()` and `client.search.searchAssets()` now throw `UnprocessableEntityError` (422) when `person_ids` has more than 200 distinct IDs, as `client.assets.list()`, `client.assets.counts()` and `client.assets.clusterByGeo()` already did. IDs are counted after splitting comma-delimited values and removing duplicates.

## [0.199.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.198.0...v0.199.0) (2026-12-04)

### Features

* **album-assets:** `client.albumAssets.list()` takes a new optional `asset_state` query parameter, `live` or `all`. It is typed `'live' | 'all'`. The default, `live`, behaves as before and leaves out memberships of photos in the trash. `all` also returns memberships of photos in the trash. Memberships of albums in the trash are never returned, whichever value you pass. Fetching one membership by ID still reports not found when its photo is in the trash, so a row returned by `all` can be not found when fetched by ID. A server that predates the option ignores it and returns only live memberships, so use it against an up-to-date API. ([f87e0a7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f87e0a7872cc7d24a159d20df64cea6f884386b3))

### Documentation

* **events:** the `client.events.list()` doc comment now says that a client which keeps a trashed photo's memberships and hides them can read memberships with `asset_state=all` instead of re-reading them on `asset_trashed` and `asset_restored`, and that the same read after `album_restored` also returns memberships of photos still in the trash. The behavior itself is unchanged. ([f87e0a7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f87e0a7872cc7d24a159d20df64cea6f884386b3))

## [0.198.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.197.0...v0.198.0) (2026-12-04)

### Features

* **stacks:** `client.stacks.removeAssets()` now reports which assets it removed. It returns a `StackRemoveAssetsResponse` with two arrays of asset IDs instead of an empty `DeletionResponse`. `removed_assets` lists the IDs this call took out of the stack. `not_in_stack_assets` lists every other requested ID: IDs that were never in the stack, IDs another request removed first, and IDs an earlier attempt removed before the SDK retried the call. These are not errors. Each distinct requested ID appears in exactly one array, in no guaranteed order. A removal that leaves fewer than 2 members still ungroups the rest, but only requested IDs are listed; once a stack is gone, a later call throws `NotFoundError`. To undo a removal, re-add only `removed_assets`. `StackRemoveAssetsResponse` is now its own interface rather than an alias of `DeletionResponse`. Code that stores the result as a `DeletionResponse` still compiles, but a mock or stub that returns `{}` as a `StackRemoveAssetsResponse` now needs both arrays. ([dd8c29e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dd8c29e7de47c1018520b93fe5354c6aebb7d17b))

### Documentation

* **stacks:** the `stacks` method doc comments describe stack behavior in plainer terms, such as how `createStack()` and `addAssetsToStack()` move a whole stack when you include its chosen cover. The behavior itself is unchanged. ([80712dd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/80712dd551c3773d39c7b58458165566710d951c))

## [0.197.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.196.0...v0.197.0) (2026-12-03)

### Documentation

* **albums:** the `albums.delete()`, `albums.trash()`, `albums.restore()`, `albums.create()` and `albums.update()` doc comments describe the album trash rules under API behavior below, and `albums.assetsAssociations.remove()` now suggests moving an album to trash rather than deleting it. ([a1cc9d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a1cc9d81e25434f2c5e40fa444882e85053c108f)), ([c69b171](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c69b1714e68a1efca136e41a2693d4c0af975b68))

### API behavior

These come from the API, not this release, and apply to every SDK version:

* `albums.delete()` now permanently deletes only an album that is already in trash, and only the library owner can call it. It throws `ConflictError` (409) for an album that is not in trash, so call `albums.trash()` first, and `PermissionDeniedError` (403) for a collaborator or viewer, or for an API key or OAuth token without permanent-delete permission. It still succeeds without a change if the album is already gone. Permanent deletion cannot be undone.
* An album in trash no longer keeps its name reserved, as the 0.196.0 notes said. `albums.create()` and `albums.update()` ignore albums in trash, so creating an album with a name used only by an album in trash makes a new, separate album, and renaming to that name succeeds. `albums.restore()` throws `ConflictError` (409) if a live album now has the same name, ignoring case and surrounding whitespace; the album stays in trash, so rename the live album, then restore.

## [0.196.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.195.0...v0.196.0) (2026-12-02)

### Features

* **albums:** albums can now be moved to trash and restored. `client.albums.trash(albumID)` hides an album from album lists, album filters and search, but keeps its name, description, cover and assets; the photos themselves stay in the library. `client.albums.restore(albumID)` brings it back unchanged and returns the `AlbumResponse`. Both are safe to repeat. An album left in trash is permanently deleted after 90 days. `client.albums.delete()` still deletes the album permanently, in or out of trash. ([a6bd560](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a6bd56003303de920e0a4c5bb9f8be353ba73383))
* **albums:** `AlbumResponse` has a new optional `trashed_at` field, set while the album is in trash and `null` otherwise. `albums.retrieve()` still returns an album in trash, with `trashed_at` set. ([64a8353](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64a83531153e190c2f6dc54a3aea6f67ac1440ea)), ([1f6595d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1f6595dc53fc15d5dd6ad99506576220fffa9e16))
* **albums:** `albums.list()` takes a `state` parameter: `'live'` (the default), `'trashed'` (most recently trashed first) or `'all'`. ([64a8353](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64a83531153e190c2f6dc54a3aea6f67ac1440ea))
* **events:** `events.get()` and `events.list()` can return the new `album_trashed` and `album_restored` event types. `album_deleted` still means permanent deletion. Neither comes with `album_asset_*` events: on `album_trashed`, drop the album from your copy; on `album_restored`, re-read the album and its memberships. ([64a8353](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64a83531153e190c2f6dc54a3aea6f67ac1440ea))

### API behavior

These come from the API, not this release, and apply to every SDK version:

* `albums.list()` now leaves out albums in trash unless you pass `state='trashed'` or `state='all'`.
* `albums.update()`, `albums.assetsAssociations.add()` and `albums.assetsAssociations.remove()` throw `NotFoundError` while the album is in trash. Restore it first.
* An album in trash keeps its name reserved: `albums.create()` or `albums.update()` with that name throws `ConflictError` (409).

## [0.195.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.194.0...v0.195.0) (2026-12-02)

### Features

* **albums:** `client.albums.assetsAssociations.remove()` now reports which assets it removed. It returns an `AssetsAssociationRemoveResponse` with two arrays of asset IDs instead of an empty `DeletionResponse`. `removed_assets` lists the IDs this call removed from the album. `not_in_album_assets` lists every other requested ID: IDs that were never in the album, IDs another request removed first, and IDs an earlier attempt removed before the SDK retried the call. These are not errors. Each distinct requested ID appears in exactly one array, in no guaranteed order. To undo a removal, re-add only `removed_assets`. `AssetsAssociationRemoveResponse` is now its own interface rather than an alias of `DeletionResponse`. Code that stores the result as a `DeletionResponse` still compiles, but a mock or stub that returns `{}` as an `AssetsAssociationRemoveResponse` now needs both arrays. ([95ad9fa](https://github.com/gumnut-ai/photos-sdk-typescript/commit/95ad9fa4b4bafd40f390038ee5c6620a581f3ffb))

## [0.194.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.193.0...v0.194.0) (2026-11-24)

### ⚠ BREAKING CHANGES

* **typescript:** the SDK now supports TypeScript 5.0 or later, up from 4.9. Runtime-specific `fetchOptions` types, such as undici's `dispatcher` in the README's proxy example, import declarations through `.d.ts` paths that TypeScript 4.9 can't resolve, so they never type-checked there. CI now checks the published package with TypeScript 5.0 and 7, and no longer with 4.9. Upgrade to TypeScript 5.0 or later. ([b589c7a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b589c7a7ab11f9d84f23164218094113972e97f9)), ([c74363a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c74363a1cca257367d6cad10319e4b48267b9446))
* **assets:** the params of `assets.updateAsset()`, and each update's `change` in `assets.bulkUpdateAssets()`, no longer accept arbitrary extra keys. A misspelled field such as `{ ratng: 5 }` now fails to compile; the API already rejected it with 422. Remove any fields the API doesn't define. ([08a8448](https://github.com/gumnut-ai/photos-sdk-typescript/commit/08a844864555ecba4cd4b63586deb2813627c0fb))

### Features

* **events:** add `client.events.list()`, which fetches later pages of the events feed as you iterate with `for await`. It takes the same parameters as `events.get()`, starting after `after_cursor`, and returns `EventsPage` pages. To sync a local copy, iterate pages rather than events: apply each page, then store its `next_cursor` as the checkpoint to pass as `after_cursor` next time. ([728ef3f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/728ef3fba649c165254f9c9d461a364f18625980)), ([d589227](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d5892272f6f99ff3d5ab2431ad5758d20ca35279))
* **errors:** error messages now show the API's `detail`, such as `404 Asset not found`, instead of the raw response body. Validation errors are summarized as `body.name: Field required; ...`. A body without a usable `detail` keeps the previous message. The error class, `status` and `error` are unchanged; if your code matches on `message`, branch on those instead. ([d78bb85](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d78bb854ff4390bcb34ad6cea8516bc31942162d))
* **errors:** add `APIError.code`, the stable machine-readable code that library-sharing errors return beside `detail`. It is `undefined` for other errors. ([30d6d5e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/30d6d5e6a5fed3ad5c5ccc66654c6a126d8cb6ed))

### Bug Fixes

* **oauth:** `client.oauth.authURL()`, `client.oauth.exchange()`, `client.oauth.logoutEndpoint()` and `client.ping.get()` now work on a client without an API key, and never send an `Authorization` header. Before, a keyless client threw "Could not resolve authentication method". See "OAuth tokens" in the README to sign people in and call the API with the `access_token` that `exchange()` returns. ([64fd4cd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64fd4cd33e9d6c7f12648c0620a3441ab5b463ae))
* **faces, feedback:** `client.faces.create()` and `client.feedback.submit()` no longer retry by default. Neither endpoint is idempotent, so a retry after a timeout or 5xx could create a duplicate face or send duplicate feedback. To retry anyway, pass `maxRetries` on the request, or set a client `maxRetries` other than the default 2. See "Method defaults" in the README. ([fb4c7b0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fb4c7b0a37cfffd4adac2975db97bf27eeb5a9c1))
* **fetchOptions:** runtime-specific `fetchOptions` types work again in the published package. The build had rewritten the optional type imports for undici, `@types/node` and node-fetch, so options such as undici's `dispatcher` weren't typed. ([dad6b28](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dad6b28f2b3aad3fb3d61cab07d73219adab3cee))
* **client:** a client copied with `withOptions()` keeps exactly its custom headers: the original's, or the `defaultHeaders` you pass. Before, the copy merged `GUMNUT_CUSTOM_HEADERS` from the environment in again, picking up values set after the original was created. ([5908ba2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5908ba2c02e8a6d58bd160887ef5880ee7012441))
* **client:** `defaultHeaders` given as a `Headers` instance or an array of pairs are no longer dropped when `GUMNUT_CUSTOM_HEADERS` is set. ([006e4c3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/006e4c323100587166319d31dd414109fe409f02))

### Documentation

* **api keys, sharing:** the methods of `client.apiKeys`, `client.libraries.members` and `client.libraries.invitations` document that they need a first-party Gumnut app session; API keys and OAuth access tokens get 403. ([08a8448](https://github.com/gumnut-ai/photos-sdk-typescript/commit/08a844864555ecba4cd4b63586deb2813627c0fb))
* **people:** `people.merge()` documents that a merge colliding with a concurrent change to the people's faces returns 409 and merges nothing; retry it unchanged. ([08a8448](https://github.com/gumnut-ai/photos-sdk-typescript/commit/08a844864555ecba4cd4b63586deb2813627c0fb))
* Method docs no longer name MCP tools such as `list_assets` or `update_face`; they describe the operation instead, such as "list assets with `album_id`". ([6378471](https://github.com/gumnut-ai/photos-sdk-typescript/commit/63784716a08b5b4563a1501fb9c4ca0aa5c11a92))
* The README adds "OAuth tokens" and "Versioning" sections, lists `ConflictError` for 409, and warns against putting a secret API key in browser code. It drops the Deno proxy example; Deno isn't a tested runtime. The LICENSE names Gumnut Labs LLC. ([64fd4cd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64fd4cd33e9d6c7f12648c0620a3441ab5b463ae)), ([dd6ef3a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dd6ef3a2e6478e2f00483df4ecd088112203acc2))

### Chores

* **types:** the `client.stacks` methods that return a stack now share one `StackResponse` type, and methods that return an empty acknowledgment, such as `albums.delete()` and `assets.trash()`, share `DeletionResponse`. The old per-method names, such as `StackCreateStackResponse`, `AlbumDeleteResponse` and `StackListStacksResponsesCursorPage`, remain as aliases, so no code changes are needed. ([d13d40d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d13d40da740871f615de720b0079a494d96ce22e))

## [0.193.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.192.0...v0.193.0) (2026-11-19)

### Features

* **uploads:** `client.assets.create()`, `client.assets.versions.append()`, and `client.assets.versions.replace()` no longer retry by default. They time out after 10 minutes, or after the file's upload time at 125,000 bytes per second if that is longer. Before, a large upload could hit the 60-second default timeout and then be uploaded again from the start. To override this, set `maxRetries` or `timeout` on the client or on the request. See "Method defaults" in the README. ([042db54](https://github.com/gumnut-ai/photos-sdk-typescript/commit/042db54d46d9386156b034fe8081b02823649b92)), ([d7ccbd3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d7ccbd386abc9eabfbe4b4e071e44ade5ebfa03b))

### Bug Fixes

* The SDK now identifies itself with `X-Gumnut-*` request headers, such as `X-Gumnut-Lang`, `X-Gumnut-Package-Version` and `X-Gumnut-Retry-Count`. These replace the `X-Stainless-*` headers. If your code sets or reads one of them, switch to the new name. ([e7637ad](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e7637ada37ebc79ba124618ae5907f030958031b))
* `package.json` now declares `engines.node` `>=22`, the oldest Node.js release still supported upstream, and lists Gumnut Labs as the author. ([f7b1652](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f7b1652d70154f9ddccda653e372d71f575294e6)), ([e7637ad](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e7637ada37ebc79ba124618ae5907f030958031b))

### Documentation

* The README examples now run as written, and CI type-checks them. The first example now calls `users.me()`. ([6058fb4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6058fb486de65024df4a33aac855efd3bd0fb621)), ([2207f6d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2207f6d91cf64e9c85969417c39c441d93b4a465))
* The README, SECURITY.md and file headers no longer mention Stainless. ([c600bd0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c600bd06bcfd58f209339cd956089dce1bb4475d)), ([cad4218](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cad421856f35a739e8cbb6c7ba92e94b5f07ed0a)), ([3f8bb7b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3f8bb7b8445b0f7991a883f97b8b653232851e71))

### Chores

* Releases are now built in a separate job without publish credentials, then published to npm with provenance. ([fbb8327](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fbb832743da46937ec349633f59a2ecb645f9bf6))

## [0.192.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.191.0...v0.192.0) (2026-11-17)

### Features

* **search:** pass `asset_id` to `search.search()` or `search.searchAssets()` to find photos that look like one already in the library, as an uploaded `image` would. A `query` is then optional; `searchAssets()` accepts `image` or `asset_id`, not both. ([98426ae](https://github.com/gumnut-ai/photos-sdk-typescript/commit/98426aee320d480d07d2bc987c99795d78e414db))

### Bug Fixes

* **search:** `searchAssets()` now sends array fields such as `person_ids` and `ratings` as repeated form fields. They were sent as `person_ids[]` and `ratings[]`, which the API ignored, so those filters were silently dropped. ([34b56dc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34b56dcaaa35cdc6c5adeb50ee6508a1e1a2c74a))

## [0.191.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.190.0...v0.191.0) (2026-11-15)

### ⚠ BREAKING CHANGES

* **assets:** each item of `AssetResponse.bodies` is now a `BodyResponse`, exported with the bodies resource. It replaces `AssetResponse.Body` and has the same fields; update references to the old name. ([fefd206](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fefd206b85ef24439da0043f56792c97b2414f9e))

### Features

* **bodies:** add `client.bodies` with `list()`, `retrieve()`, `update()`, and `delete()`. A body is a person in a photo without a face record, such as someone facing away from the camera. `list()` returns bodies newest first, filtered by `asset_id`, `person_id`, or `ids`. `update()` links a body to a person, or removes its person with `person_id: null`. `delete()` deletes a body that is not a person, keeping the asset and any person it was linked to. ([fefd206](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fefd206b85ef24439da0043f56792c97b2414f9e))
* **bodies:** pass `include: ['candidates']` to `bodies.list()` or `bodies.retrieve()` to get each body's `candidates`: up to five named people who may be the person in it, best match first. ([c113ec6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c113ec636b0a45b0799c47fe64cf46fc764a4364)), ([fefd206](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fefd206b85ef24439da0043f56792c97b2414f9e))

## [0.190.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.189.0...v0.190.0) (2026-11-13)

### ⚠ BREAKING CHANGES

* **events:** remove `created_at_lt` from `events.get()`. Drop the argument when upgrading. Store `next_cursor` and pass it as `after_cursor` to resume. Use `as_of` to give several reads the same bound. ([65f639d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/65f639d43f220c9a42a75589269339c37068429a))
* **assets:** remove `person_id` from `assets.counts()`. Pass `person_ids` with a one-element list to count assets for one person. ([65f639d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/65f639d43f220c9a42a75589269339c37068429a))
* **people filters:** `person_ids` now matches assets through either a detected face or a linked body by default. Set `person_link` to `face` to keep face-only matching, or `body` for linked-body matches. The option is available on asset listing, counts, geo clusters, and both search methods. Person `asset_count` now includes distinct assets linked by a body. ([1976681](https://github.com/gumnut-ai/photos-sdk-typescript/commit/197668124d7c16f9895835f411355f28f3a050c1))

### Features

* **assets:** request `include=bodies` when listing, retrieving, or searching assets to get boxes for people detected without a face record, with a person ID when linked. ([a5ec4ac](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a5ec4ac39e9ee07f5ec98913d90585c9f22385f1))
* **events:** the feed accepts `body` in `entity_types` and can return `body_created`, `body_updated`, and `body_deleted`. ([b05d046](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b05d04603acdbf6a9819fcc3781857200118b509))

### Documentation

* **people:** describe how merges reassign bodies and how deleting a person leaves their bodies unassigned. ([e7a20ba](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e7a20ba020f93f45fbd13f270920ff4df012796b))
* **users:** document the 403 response when a selected-library credential sets `immich_library_id` outside its grant. ([b8235dc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b8235dc974be32570422ca27276aafcf3485af75))

## [0.189.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.188.0...v0.189.0) (2026-11-11)


### Features

* **assets:** add `altitude`, the GPS altitude in meters, to `assets.updateAsset()` and to each update's `change` in `assets.bulkUpdateAssets()`. It must be finite; zero and negative values are valid. Altitude is independent of `latitude` and `longitude`: updating coordinates leaves an omitted altitude unchanged, and changing altitude does not refresh location names. Pass `null` to remove the altitude you set and reveal a lower-priority value, such as the one embedded in the file. ([19412a3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/19412a334e60ead2d3a2ccac04997c8d68d68563))
* **assets:** add `source` to `assets.updateAsset()` and to each update's `change` in `assets.bulkUpdateAssets()`: `'user'` (the default) or `'import'`. Use `'import'` to record metadata carried over from another photo service as imported values rather than user edits. User edits take precedence over imported values, and imported values over metadata embedded in the file. Passing `null` for a field clears only the chosen source's value, revealing the next one in that order. Omitting `source` keeps the existing behavior. With `'import'`, a timezone-aware `original_datetime` is treated as an instant: its local capture time is inferred from the file or the asset's coordinates, and is otherwise shown provisionally in UTC. ([52e29e3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/52e29e310aa0ebad65a053546cad6398a694f301))

### Documentation

* **search:** `search.searchAssets()` documents that `image` can be at most 25 MiB. The API rejects a larger image with 413. ([168da9b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/168da9b24fae6da5aa1cf0e6af5165e0e5a19f57))

## [0.188.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.187.0...v0.188.0) (2026-11-01)


### ⚠ BREAKING CHANGES

* **sync:** remove `client.sync`, including `client.sync.projectionReads.read()` and its exported types. `POST /api/sync/projection-reads` is now a private first-party route, outside the public API. Earlier SDK versions can still send it, but it can change without notice. ([a5305d9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a5305d9c96cd61480f9dfe052244105c831bfa1d))

### Documentation

* **search:** `search.search()` documents that indexed videos can match visible content in their stored display frame as well as text. Audio, motion and the full clip are not analyzed. ([6ed7ecd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6ed7ecd3e57b23a731d96075005480060479bc8a))

## [0.187.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.186.0...v0.187.0) (2026-10-31)


### Deprecations

* **search:** deprecate `SearchResultItem.distance` with a `@deprecated` tag; use `match_strength` to judge how closely a text search result matches. The field is still returned with the same type. ([c8c65e7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c8c65e71a1fca909c8bacab76304233bdd3427a8))

## [0.186.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.185.0...v0.186.0) (2026-10-30)


### ⚠ BREAKING CHANGES

* **search:** searches now require content, so a filter-only search returns 422. `search.search()` needs a nonblank `query`, and `search.searchAssets()` needs a nonblank `query`, an `image`, or both. Structured filters only narrow content matches; use `assets.list()` to browse by filters alone. The parameter types are unchanged. ([cbc13dd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cbc13dda38ca57daefc37bd833701380019a6689))

### Features

* **search:** add `SearchResultItem.match_strength`: `best`, `possible` or `null`. `best` results are strong matches and come first; `possible` results follow and are often unrelated. It is `null` when the search did not judge the result, such as an image search. ([1147412](https://github.com/gumnut-ai/photos-sdk-typescript/commit/114741200d9f84ec59f9d673d0e512061ec7baad))
* **faces:** add `FaceResponse.assignment_source`, which says how a face's current person was assigned: `assigned`, `clustered`, `auto_merged` or `manual`. `manual` records an explicit client assignment, confirmation or manual person merge; it does not establish individual human review, and it is independent of how the face box was created. ([a4f39ef](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a4f39efaed5abd0493cba29e7fe3936a5888e3cf))
* **faces:** `ClusterAssignmentResponse.candidates` now contains named people only. ([c0b7627](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c0b762769e39eacfaacc0af3a776f703316c07c9))

### Documentation

* **search:** `SearchResponse.data` documents that `best` matches come before `possible` ones when `match_strength` is set. ([1147412](https://github.com/gumnut-ai/photos-sdk-typescript/commit/114741200d9f84ec59f9d673d0e512061ec7baad))

## [0.185.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.184.0...v0.185.0) (2026-10-28)

### Features

* **sync:** add `client.sync.projectionReads.read()` with typed `roots`, `baseline_begin`, `baseline_page` and `relation_page` requests for the immutable `gumnut-library` version 1 contract. The exported types cover root keys and outcomes, complete projection bundles, current library scope, semantic schema/hash, finite enumeration metadata and structured error details. Face projections include their original coordinate-frame dimensions. ([17ab837](https://github.com/gumnut-ai/photos-sdk-typescript/commit/17ab8375df4097a1352657d26781f4359c6ad6b9))

### Documentation

* **sync:** explain that each content response comes from one current read-only source snapshot. Enumeration tokens bound a finite selection; they do not retain a snapshot or grant authorization. Consumers must install complete bundles and their progress atomically and reconcile changes through the event feed. The SDK supplies typed requests and responses, rather than implementing local storage or a reconciliation engine. ([17ab837](https://github.com/gumnut-ai/photos-sdk-typescript/commit/17ab8375df4097a1352657d26781f4359c6ad6b9))
* **assets:** document `large` image and `large_image` video-still variants in `AssetResponse.asset_urls`; the existing variant dictionary type is unchanged. ([05c58e6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/05c58e66c4c43185cd3e65da44e61c08f8d43029))
* **faces:** clarify assigning/removing a person and retaining versus deleting a face detection. Existing method signatures are unchanged. ([03dea1e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/03dea1e111f2628fa8fc8c9933bc261aff6cb2bf))

## [0.184.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.183.0...v0.184.0) (2026-10-27)


### Documentation

* **search:** the `search.search()` and `search.searchAssets()` descriptions now state what a search returns instead of how results are retrieved and ranked, and no longer describe a fixed top-200 candidate population. A search with a content criterion returns a limited number of the most relevant matches, not every match in the library; a structured-filter-only search returns every match, newest-first. A text `query` search can return fewer than `limit` results, or none. An empty first page means nothing within the given filters closely matches that wording: rephrase or broaden the `query`, or change the filters, rather than requesting another page. `SearchResponse.has_more` can be `false` after a short or empty page; stop paging when it is `false`. `SearchResultItem.distance` is a similarity distance for attribution only, not the result order, and is `null` when the asset matched without a visual match. ([ef4a8c1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ef4a8c1252a35619409964f111afae9abd9bfde6)), ([f8038ab](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f8038ab7960e10fea22e3847dbb97afd38d7aeb8))
* **faces:** `faces.update()` documents that sending the face's current `person_id` confirms the assignment as manual without changing the person. ([3202278](https://github.com/gumnut-ai/photos-sdk-typescript/commit/320227854a9ad73565d83a151a63efc22f4c79ad))
* **users:** `UserResponse.face_detection_preference` now documents that faces are currently detected automatically when it is `true` or `null`, not only when it is `true`. ([61576cd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/61576cde602b5917dd893973683c36e64b762f43))

## [0.183.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.182.0...v0.183.0) (2026-10-20)


### ⚠ BREAKING CHANGES

* **tasks:** remove `'image_quality'` and `'face_template_removal'` from `TaskResponse.task_type` and the `task_type` parameter of `tasks.list()`. Both task types were retired and no longer ran, and the API has deleted their old task records, so no task returns either value. Filtering `tasks.list()` on either value now returns `422`. ([786b014](https://github.com/gumnut-ai/photos-sdk-typescript/commit/786b01428b8a4cee472c7eae022389e031ad5957))

### Features

* **albums:** add a `name` parameter to `albums.list()`, which filters albums by case-insensitive substring match on their name. Surrounding whitespace is trimmed, a blank value applies no name filter, and characters such as `%` and `_` are matched literally. ([a76fddb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a76fddbd070063d9e4ac70737ce6c509eaa3d2ee))
* **tasks:** add `TaskResponse.outcome`, a stable outcome code whose meaning depends on `task_type`. For a successful `face_detection` task it is `ran` (detection ran, possibly finding no faces), `skipped_photo_location`, `skipped_location_unread`, `skipped_owner_off` or `skipped_owner_region`. It is `null` for other task types, for tasks that have not succeeded, and for skips with no explanation. More codes may be added for any task type; treat an unrecognized code as no explanation. ([d49f56f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d49f56fd1602a52bbc1c5b99a0682543f5d63641))

### Deprecations

* **tasks:** `TaskResponse.celery_task_id` is deprecated; use `id`. `tasks.get()` documents its task ID argument as the task's `id`, and still accepts the legacy identifier for compatibility. ([d49f56f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d49f56fd1602a52bbc1c5b99a0682543f5d63641))

### Bug Fixes

* **package:** source maps for the CommonJS entry point (`require('gumnut-sdk')`) now point at the right lines; the legacy constructor shim is appended after the compiled code instead of shifting it. ([8ef5d69](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8ef5d697952246d7a7710ce4a0bd90e6c84431df))
* **package:** the `tsconfig` shipped with the package's TypeScript sources now uses `node16` module resolution, which TypeScript 6 requires. ([217a898](https://github.com/gumnut-ai/photos-sdk-typescript/commit/217a89807d896f46594d6ff52826252ab72cde96))

### Documentation

* **tasks:** the `face_template_removal` task type was described as historical only before this release removed it. ([57f5c8c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/57f5c8cd74b01284dfcba173acebdf518f1b7b9e))

## [0.182.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.181.0...v0.182.0) (2026-10-16)


### Bug Fixes

* **feedback:** `client.feedback.submit()` now follows the client's retry settings instead of never retrying (it previously forced `maxRetries: 0`), so by default (`maxRetries: 2`) a submission that fails with a retryable error, such as a lost connection or a `5xx`, is retried up to twice. A server error or a lost response may mean the report was already delivered, so a retry can deliver the same report more than once. To keep the earlier single attempt, pass `{ maxRetries: 0 }` as the request options. The 0.181.0 notes describe the earlier behavior. ([514aadc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/514aadc37ca18d1b43b5cda076feae779bec77d7))

### Documentation

* **feedback:** the `client.feedback.submit()` description no longer asks for one report per distinct problem or advises against retrying or resubmitting. It still says that a server error or a lost response may mean the report was already delivered. ([2cb53c9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2cb53c94f2ce60fcd20e08d86ec1c479e0e0176e))
* **faces:** document that `ClusterAssignmentResponse.distance_to_person` is `null` and `ClusterAssignmentResponse.candidates` is empty when the library owner's settings do not allow automatic face detection. ([ebc1b47](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ebc1b47fa644a698a2a799f44114088a3d9bf46a))

## [0.181.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.180.0...v0.181.0) (2026-10-15)


### Features

* **feedback:** add `client.feedback.submit()`, which reports friction met while using Gumnut: a blocked or failed task, a missing capability, confusing behavior or results, a workaround, or a suggestion, even when the task ultimately succeeds. `feedback_type` (`'bug'`, `'missing_capability'`, `'confusing_behavior'`, `'suggestion'` or `'other'`) and `message` (1 to 4,000 characters) are required; `task_completed` and `tool_names` are optional. It requires write access. The returned `FeedbackResult` has `status: 'submitted'`, which confirms intake only, not review or a fix. Leave credentials, photos, signed URLs, personal or library names, precise locations and other private content out of the report. The method does not retry by default (`maxRetries: 0`): a server error or a lost response may mean the report was already delivered, and resubmitting can create a duplicate. ([90ce557](https://github.com/gumnut-ai/photos-sdk-typescript/commit/90ce55796ebe10ad94a44aef3224c15f67eda5af)), ([0e9a7a9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0e9a7a96eb629e3f5477ea05dec852d02ad299b5))

### Documentation

* **users:** `client.users.update()` now documents that changing `face_detection_preference`, `home_country` or `home_subdivision` keeps face data already stored. The API no longer removes the stored face recognition data of the user's libraries when the preference is turned off or a home region without face detection is declared; the preference applies to photos processed from then on. Declaring such a home region still sets the preference to `false`. The 0.180.0 notes describe the earlier behavior. ([c1fdefd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c1fdefd06ed0acb271f95cba1d771440d201d57d))
* **tasks:** the `face_template_removal` task type on `TaskResponse.task_type` is now described as removing the stored face templates of every library an owner owns, without tying it to turning face detection off. ([c1fdefd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c1fdefd06ed0acb271f95cba1d771440d201d57d))

## [0.180.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.179.0...v0.180.0) (2026-10-14)


### Features

* **users:** add `home_country`, `home_subdivision`, `face_detection_preference` and `face_detection_available` to `UserResponse`, returned by `client.users.me()` and `client.users.update()`. `home_country` is an ISO 3166-1 alpha-2 code (for example `US`) and `home_subdivision` an ISO 3166-2 state or province code without its country prefix (for example `CA` for US-CA); each is `null` until declared. `face_detection_preference` says whether automatic face detection is on for the libraries the user owns: `true` is on, `false` is off, and `null` means the user has not chosen yet. Faces are detected automatically only when it is `true`. `face_detection_available` is `false` when the declared home region is one where automatic face detection is not offered; the preference is then `false` and cannot be set to `true`. ([b756443](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b756443666ddd572294ed3c6b7f22759e3892d79))
* **users:** add `home_country`, `home_subdivision` and `face_detection_preference` to `client.users.update()`. Omit a field to leave it unchanged. `home_country` and `face_detection_preference` do not accept `null`; send `null` for `home_subdivision` to clear it. `home_subdivision` is required when the home country is `US`, and changing the country clears it unless the same request sets it. These three fields can be changed only from a signed-in app session: an API key or OAuth credential that sends any of them gets `403`, and nothing changes. Setting `face_detection_preference` to `true` returns `409`, which is not retryable, when automatic face detection is not available for the home region. Turning the preference off, or declaring a home region where face detection is not available, permanently removes the stored face recognition data of every library the user owns; detected face boxes and their people are kept. ([b756443](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b756443666ddd572294ed3c6b7f22759e3892d79))
* **tasks:** add the task type `face_template_removal` (remove the stored face templates of every library an owner owns after automatic face detection is turned off) to `TaskResponse.task_type` and the `task_type` parameter of `client.tasks.list()`. ([b756443](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b756443666ddd572294ed3c6b7f22759e3892d79))

## [0.179.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.178.0...v0.179.0) (2026-10-14)


### Features

* **people:** add `client.people.bulkUpdatePeople()`, which applies up to 200 per-person changes in one atomic request. Each item in `updates` has a person `id` and a `change` with the same fields as `client.people.update()` (name, birth date, `is_hidden`, `is_favorite`, thumbnail face), so different people can get different changes. A duplicate ID returns `422`. An unknown or inaccessible ID returns `404`. Any failing item rejects the whole batch, and nothing is written. Items apply in request order, and each rename is checked against the names left by earlier items, so swapping two people's names or giving two people the same name returns `409`. ([b0e5497](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b0e549755fbe27f032345f973d5b0526875d602d)), ([b7a0073](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b7a007356bf006056eabb1f540da2c05363145df))

### Bug Fixes

* **people:** `is_hidden` and `is_favorite` on `client.people.update()` are now typed as `boolean`; they no longer accept `null`. An explicit null previously caused a server error; the API now rejects it with a `422`. Omit a field to leave it unchanged. ([b0e5497](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b0e549755fbe27f032345f973d5b0526875d602d))

### Documentation

* **libraries:** on `client.libraries.invitations.create()` and `client.libraries.invitations.join()`, document `503` as an authentication-provider outage (retry sign-in later), not as invitations being turned off. ([335aed2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/335aed2a73f4bf130e502d76543389fe521d4a06))

## [0.178.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.177.0...v0.178.0) (2026-10-13)


### ⚠ BREAKING CHANGES

* **assets:** remove `AssetResponse.metrics` and the `metrics` value of the `include` parameter on `client.assets.retrieve()`, `client.assets.list()` and both search methods. Both were deprecated in the previous release. The API now rejects `include: ['metrics']` with a `422`. Read `AssetResponse.quality_score` instead: it is returned by default, with no `include` value needed. ([a5cce1a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a5cce1aa8cbf2fa8f3d63ee4a2f7131242d68f98))

## [0.177.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.176.0...v0.177.0) (2026-10-13)


### Features

* **people:** add `include_hidden` to `client.people.list()`. Listings now leave out people marked hidden (`is_hidden`) by default; pass `include_hidden: true` to include them. When you pass `ids`, `include_hidden` defaults to `true` (as `name_filter` defaults to `all`), so lookups by ID still return hidden people. `client.people.retrieve()` and people embedded in asset responses are unchanged. ([577065d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/577065d3572aa40e276fdd2483e26b75723e5e5e))

### Documentation

* **faces:** document that `ClusterAssignmentResponse.candidates` leaves out hidden people. ([577065d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/577065d3572aa40e276fdd2483e26b75723e5e5e))

## [0.176.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.175.0...v0.176.0) (2026-10-13)


### Features

* **assets:** add `AssetResponse.quality_score`, a photographic quality score from 0 (worst) to 1 (best), judged from the image alone: focus, exposure, noise, composition and capture flaws. It is returned by default from `client.assets.retrieve()`, `client.assets.list()` and both search methods, with no `include` value needed. The scale is fixed, so scores are comparable across photos and libraries. Scores take a few distinct values, so photos of similar quality tie. It does not reflect who is pictured, and it is `null` when the asset has no score. `AssetResponse.metrics` and `include: ['metrics']` are deprecated and will be removed; use `quality_score` instead. ([e6e2802](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e6e280202bbd4ab17950c120e939647c618b0540))
* **tasks:** add the task types `quality_scoring` (rate an image's photographic quality) and `person_metrics_refresh` (recompute one person's face-matching summary after their faces change) to `TaskResponse.task_type` and the `task_type` parameter of `client.tasks.list()`. ([34680e8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34680e837f7be40dbb117b3644fda879d01fe595)), ([cf66cbf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cf66cbfbad15035a74bfe42816d1d033d7797de4))

### Documentation

* **albums, libraries, people:** document on `create()` and `update()` that creating reuses a matching record without changing it and never deletes existing records, and that an update overwrites the supplied fields with no automatic undo while leaving omitted fields unchanged. ([c0bcc82](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c0bcc82e686b2dc46b8909ea05ea3ff8fdda3f0f))

## [0.175.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.174.0...v0.175.0) (2026-10-08)


### Features

* **assets:** add `client.assets.move()`, which moves assets from one library to another, keeping their IDs and stored files. Pass `asset_ids`, `source_library_id` and `destination_library_id`. The caller must own the source library and own or collaborate on the destination; a scoped credential must cover both libraries and allow both `write` and `delete_permanently`. Moved assets leave the source library's albums, people and stacks. `AssetMoveResponse.data` holds one result per distinct asset ID, in request order: an `outcome` of `moved`, `already_in_destination` (a success, so repeating a request is safe) or `failed`, with a `failure` of `unavailable`, `changed_source`, `duplicate`, `quota` or `busy`. A `409` means a concurrent change interrupted the request and nothing moved, so retry it unchanged; a `503` means moving assets is turned off, so retry later. ([0f788b9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0f788b9879d630d7d2ec5fd2977fec37e6759a00))

### Documentation

* **events:** document `asset_moved_out` and `asset_moved_in`, recorded in the library an asset left and the library it joined; neither has a `payload` or names the other library. An asset keeps its ID when it moves and its faces move with it, and `client.assets.retrieve()` is not scoped to a library, so never decide library membership with it. For every event whose `entity_id` is an asset ID, re-read with `client.assets.list()`, passing the feed's `library_id`, the `ids` and `state: 'all'`, and read faces with the feed's `library_id` too. Upsert what the read returns, and remove what it omits from your copy of that library only. `asset_moved_out` is not a deletion: the asset may have moved back by the time you read the event. ([9260c0b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9260c0b4d587bb2f29e78f04841d2c0ddcacc91b))

## [0.174.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.173.0...v0.174.0) (2026-10-06)


### Features

* **stacks:** add an `include` parameter to `client.stacks.listStacks()` and an `asset_ids` field to stack responses. With `include: ['asset_ids']`, each listed stack carries the IDs of its live members, earliest capture time first, so a client can pick a representative frame without one member read per stack. The field is `null` unless requested; an unknown `include` value returns `422`. ([33b8af6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/33b8af65a33b523946f8de3f0609e4dbecea1c5c))
* **events:** add `EventsResponse.next_cursor`; store it after applying a page and pass it as `after_cursor` to continue. The feed is now commit-safe: reading forward from a stored cursor returns every committed event after it, each once, in feed order rather than commit order. `created_at_lt` is deprecated and ignored, and `created_at` is for display only, not a sync checkpoint. ([4babdf0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4babdf0cf44de519d6269d6731c2c350d4758695))
* **events:** add `EventsResponse.as_of` and an `as_of` parameter to `client.events.get()`, so several reads in one sync, such as one per entity type, stop at the same point. Use it for one sync only; never store it. ([b92459e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b92459eb5bea18cff2e4fa8c433af9e62f12aa6f))

### Documentation

* **events:** document `asset_trashed`, `asset_restored`, `library_trashed` and `library_restored`. Trashing or restoring an asset changes its faces, album memberships and its people's and stack's counts without separate events, so re-read them on either event. Permanently deleting an asset records an `album_asset_removed` per membership; `album_deleted` does not, so drop the album's memberships with it. ([5ea3dca](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5ea3dcab93aa332e23a360c3857c48d67e3bf3a7))
* **albums, people, libraries:** document that `create()` reuses an existing record whose name matches, ignoring case and surrounding whitespace (`200` instead of `201`), returns `409` when another supplied field differs, and that renaming onto another record's name returns `409`; trashed library names stay reserved until purged. ([8bb1e30](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8bb1e30153848fc6c62552a62e6010e073c464a8))
* **albums, people:** document that a supplied `name` must not be blank and is trimmed of surrounding whitespace. ([a31d9ba](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a31d9ba3e3ebef6d5c92d78fb1d214b785566009))
* **events:** document that `person_updated` fires only for a person's own fields, and that `face_updated` and `face_deleted` payloads carry `previous_person_id`; refetch both persons and handle a `404` for one deleted in the same change. ([33a29c4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/33a29c432977875f2fa47367262780cd346c85c5), [f412305](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f4123056dc1fe83b7f79f28d1b40ea754e5652d5))

## [0.173.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.172.0...v0.173.0) (2026-09-24)


### Documentation

* **libraries:** document that `client.libraries.create()` and `client.libraries.update()` reject a blank or whitespace-only `name` — the API now returns `422` — and trim surrounding whitespace from it. `update()` still leaves the name unchanged when `name` is omitted or `null`. ([23d663f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/23d663ff6476c945dcaa4d2a710505f875ac237a))

## [0.172.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.171.0...v0.172.0) (2026-09-22)


### Features

* **users:** add `immich_library_id` to `UserResponse` (returned by `users.me()`) and to `users.update()`: the library Immich clients connect to, or `null` to use the default. Omit it to leave the preference unchanged or send `null` to clear it; an id the caller cannot choose returns `404`. ([e7c4a99](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e7c4a99122232794a0e78e7c86f4fb415e71a59e))

## [0.171.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.170.0...v0.171.0) (2026-09-22)


### Features

* **libraries:** add generated member and invitation methods, including invitation preview and join, member role changes, and cursor-paginated lists. Sharing management, preview, join, and leave require a first-party Gumnut session; an API key does not authorize these methods. ([74bf306](https://github.com/gumnut-ai/photos-sdk-typescript/commit/74bf30628433c1f4761efef7fa4d4ce91ad73b49))
* **libraries:** add `owner` and the caller's `role` to `LibraryResponse`; document that `all_libraries` credentials include active joined libraries while `selected_libraries` stays fixed. ([67f9c59](https://github.com/gumnut-ai/photos-sdk-typescript/commit/67f9c594927986e2a6f34793b032453308a6c235), [74bf306](https://github.com/gumnut-ai/photos-sdk-typescript/commit/74bf30628433c1f4761efef7fa4d4ce91ad73b49))
* **search:** add an `image`/`video` `media_type` filter and `SearchResponse.has_more` for page navigation. ([72afe66](https://github.com/gumnut-ai/photos-sdk-typescript/commit/72afe66385981e5c758d41ad13ea82777783f465), [697ae46](https://github.com/gumnut-ai/photos-sdk-typescript/commit/697ae46c682abd1827c4e5e131621eea3aa7d490))
* **users:** add `users.update` for the authenticated user's `demo_mode_enabled` and `favorite_display_mode` preferences, and include `demo_mode_enabled` in `UserResponse`. ([cebda59](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cebda5982df2d6a4a092cdc1c7f3a3d4da05cdf3), [3df5791](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3df5791b0066602accad1a7297804b12f6d7bf6a))

### Documentation

* **api:** clarify owner storage-cap accounting for uploads, OAuth first-time provisioning errors, and the `409` when trashing a user's last live library. ([8b87246](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b8724690b812b4b51fa045d6a20d87723aaf1c3), [29d73da](https://github.com/gumnut-ai/photos-sdk-typescript/commit/29d73da67eaa06dce59a5f56170a376a149b6c90), [177a66a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/177a66a696b4b096bcb56c403d38333569137ac3), [58b323c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/58b323cb1fae75213633d5aa8ec64ba8c515646c))


### Chores

* **stlc:** seal custom-code tracking files ([bfc923d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bfc923d90119d8a5562d630da6d5cc033af63b3a))

## [0.170.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.169.0...v0.170.0) (2026-09-08)


### Features

* **api:** api update ([17940f0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/17940f01e966fa66ae854d38859c505054f6442b))

## [0.169.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.168.0...v0.169.0) (2026-08-28)


### Features

* **assets:** add `bbox` and `center`/`radius` location filters to time-bucket counts ([171090f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/171090f0c668ffc26b75ec6a61cfa44fe7c29ff9))

## [0.168.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.167.0...v0.168.0) (2026-08-28)


### Features

* **assets:** add `order` and `starting_after_bucket` to time-bucket counts ([58dc5fe](https://github.com/gumnut-ai/photos-sdk-typescript/commit/58dc5fe6939945db12d1bd348493db09b53a609a))
* **assets:** add exact `ratings` filters to listing, geo clusters, counts, and search ([cda9a6b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cda9a6b782aa88274bd59deaaf9f0e02f64244fb))

## [0.167.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.166.0...v0.167.0) (2026-08-26)


### Features

* **assets:** add day, week, month, and year count buckets with timezone-naive bounds ([87d245b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/87d245b5d358771fcd010e881e907c635a6d0090))

## [0.166.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.165.0...v0.166.0) (2026-08-25)


### Features

* **api:** add media-type filtering to asset listing, counts, and geo clusters ([fe39929](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fe399291d7e85879da327316252ebffd3632bff6))
* **api:** add favorite/rating writes and rating metadata responses ([2e0f6da](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2e0f6dadf308b2c0dc0edf9be33da3d7a390eb00))

## [0.165.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.164.0...v0.165.0) (2026-08-21)


### Features

* **api:** expose asset version append and replace ([8576d54](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8576d54f84ed3170cf40c983593e0043d9e27d11))

## [0.164.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.163.0...v0.164.0) (2026-08-20)


### Features

* **api:** api update ([c34e272](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c34e272c6866c662474b366ef0036371753ee875))


### Documentation

* **events:** describe the events resource ([87e242e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/87e242e1d1c9771744b774f083abee97928224ad))

## [0.163.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.162.0...v0.163.0) (2026-08-20)


### Features

* add promote, sync and release-please workflows ([8e560a8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8e560a8e0fd6e7bbd60f3d4e2ca77ef33c531caf))
* configure release-please ([22b3294](https://github.com/gumnut-ai/photos-sdk-typescript/commit/22b3294699c218992d91c708a597fa1e34bfc054))
* initial stlc build ([b1bdd05](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b1bdd05e5af8c9a1f2a55b6e5d4022fc71284e6d))


### Styles

* quote workflow step names the way prettier wants ([2228f3a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2228f3aa5377460fe753a95b80dd451663123aaa))

## 0.162.0 (2026-08-20)

Full Changelog: [v0.161.0...v0.162.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.161.0...v0.162.0)

### Features

* **api:** api update ([172e374](https://github.com/gumnut-ai/photos-sdk-typescript/commit/172e37416bb2429d4143dd339cf1f0d3af56836f))

## 0.161.0 (2026-08-19)

Full Changelog: [v0.160.0...v0.161.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.160.0...v0.161.0)

### Features

* **api:** api update ([a28f68f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a28f68fb4317cd048e35b00dcebe45541e54c1e0))

## 0.160.0 (2026-08-18)

Full Changelog: [v0.159.0...v0.160.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.159.0...v0.160.0)

### Features

* **api:** api update ([afec03d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/afec03dd1ec8d713e726fc75a94e288356571d43))

## 0.159.0 (2026-08-17)

Full Changelog: [v0.158.0...v0.159.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.158.0...v0.159.0)

### Features

* **api:** api update ([5e514aa](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5e514aaada7b93a5f83017735385cbb7c3dfea1f))

## 0.158.0 (2026-08-14)

Full Changelog: [v0.157.0...v0.158.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.157.0...v0.158.0)

### Features

* **api:** api update ([c8245ce](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c8245ce19107a981834d5722025120997d78d06e))

## 0.157.0 (2026-08-11)

Full Changelog: [v0.156.0...v0.157.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.156.0...v0.157.0)

### Features

* **api:** add task response model ([c98c737](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c98c73769386391d9f63be28f632ccd55ff8fc79))
* **api:** task endpoints ([57d41d9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/57d41d942c5741cd54585f67acfb47161bc40271))

## 0.156.0 (2026-08-10)

Full Changelog: [v0.155.0...v0.156.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.155.0...v0.156.0)

### Features

* **api:** api update ([517449f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/517449fd1691cf78fe1481112b43ef00468250d4))

## 0.155.0 (2026-08-10)

Full Changelog: [v0.154.0...v0.155.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.154.0...v0.155.0)

### Features

* **api:** asset version endpoints ([8383731](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8383731e870ea080b4cd850714675f2cca2f48b7))

## 0.154.0 (2026-08-07)

Full Changelog: [v0.153.0...v0.154.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.153.0...v0.154.0)

### Features

* **api:** api update ([6643098](https://github.com/gumnut-ai/photos-sdk-typescript/commit/66430986c16b317c04f5f4e05410003ac929c719))
* **api:** api update ([9325784](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9325784100f17248463a608fcb1883cc05655172))

## 0.153.0 (2026-08-05)

Full Changelog: [v0.152.0...v0.153.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.152.0...v0.153.0)

### Features

* **api:** api update ([bf23ecf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bf23ecf1b6f51294bfaff645a97240e7f374791e))

## 0.152.0 (2026-08-05)

Full Changelog: [v0.151.0...v0.152.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.151.0...v0.152.0)

### Features

* **api:** api update ([f26bd72](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f26bd72f8c500d0f0163c3822622697bfe2d8223))

## 0.151.0 (2026-08-05)

Full Changelog: [v0.150.0...v0.151.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.150.0...v0.151.0)

### Features

* **api:** api update ([28e84cf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/28e84cfb3e3332cd8e76e9356a3103c803f91e32))

## 0.150.0 (2026-08-04)

Full Changelog: [v0.149.0...v0.150.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.149.0...v0.150.0)

### Features

* **api:** api update ([dcc585f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dcc585f67144ca7310c92b3143771d420b9debab))

## 0.149.0 (2026-07-31)

Full Changelog: [v0.148.1...v0.149.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.148.1...v0.149.0)

### Features

* **api:** api update ([22589d3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/22589d3d91e7c620e14d97389b109544a9707494))

## 0.148.1 (2026-07-31)

Full Changelog: [v0.148.0...v0.148.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.148.0...v0.148.1)

### Bug Fixes

* **stlc:** stop hand-edited CI workflows from blocking seals and builds ([a9edde0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a9edde088de711afea983336e0639e3533614bad))

## 0.148.0 (2026-07-29)

Full Changelog: [v0.147.0...v0.148.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.147.0...v0.148.0)

### Features

* **api:** api update ([4676cd3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4676cd3b7daf5aedafaf462f97ca7ea31cec81a6))

## 0.147.0 (2026-07-29)

Full Changelog: [v0.146.0...v0.147.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.146.0...v0.147.0)

### Features

* **api:** api update ([c536171](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c536171b794cd68116f12297128266d46df169e8))


### Chores

* **internal:** codegen related update ([e81cc4d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e81cc4d97fd07f4e6466cf414e996119e1ba383d))

## 0.146.0 (2026-07-27)

Full Changelog: [v0.145.0...v0.146.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.145.0...v0.146.0)

### Features

* **api:** manual updates ([10fe446](https://github.com/gumnut-ai/photos-sdk-typescript/commit/10fe4460fbff6a8e6761e5d048301ada5cbb763e))

## 0.145.0 (2026-07-27)

Full Changelog: [v0.144.0...v0.145.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.144.0...v0.145.0)

### Features

* **api:** api update ([44e7605](https://github.com/gumnut-ai/photos-sdk-typescript/commit/44e7605c1ca70eda38d61e2b64f1725da8ef6e4a))

## 0.144.0 (2026-07-26)

Full Changelog: [v0.143.0...v0.144.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.143.0...v0.144.0)

### Features

* **api:** api update ([cb42846](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cb42846520d7525071b62d3789f5254ba75d863c))

## 0.143.0 (2026-07-26)

Full Changelog: [v0.142.0...v0.143.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.142.0...v0.143.0)

### Features

* **api:** api update ([8ea6797](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8ea6797b31d61e7fbe40190412ac982ab459b4ca))

## 0.142.0 (2026-07-26)

Full Changelog: [v0.141.0...v0.142.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.141.0...v0.142.0)

### Features

* **api:** more stacks endpoints ([2f68ff4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2f68ff43a06ddf988f9526f1546297f41f0b744f))

## 0.141.0 (2026-07-25)

Full Changelog: [v0.140.0...v0.141.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.140.0...v0.141.0)

### Features

* **api:** api update ([2521cb8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2521cb84b82c0281d4893cab77e14ff0be223d20))

## 0.140.0 (2026-07-25)

Full Changelog: [v0.139.0...v0.140.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.139.0...v0.140.0)

### Features

* **api:** api update ([3ca4740](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3ca4740dcd767b88ac3cfa3cbfaa6af26c7618dc))

## 0.139.0 (2026-07-24)

Full Changelog: [v0.138.0...v0.139.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.138.0...v0.139.0)

### Features

* **api:** api update ([c51aaca](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c51aaca886a4c856e5868db91306b764366e6cba))

## 0.138.0 (2026-07-23)

Full Changelog: [v0.137.0...v0.138.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.137.0...v0.138.0)

### Features

* **api:** api update ([4f0339f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4f0339f99e5fef275034bb2b2277f12370a1b7f2))

## 0.137.0 (2026-07-22)

Full Changelog: [v0.136.0...v0.137.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.136.0...v0.137.0)

### Features

* **api:** api update ([25545da](https://github.com/gumnut-ai/photos-sdk-typescript/commit/25545da1306a260771ee9e5e7ffad00b73f8f7f0))

## 0.136.0 (2026-07-22)

Full Changelog: [v0.135.0...v0.136.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.135.0...v0.136.0)

### Features

* **api:** api update ([d99ad0b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d99ad0b540cf7213fb30d7b7971bc05639f9fa29))

## 0.135.0 (2026-07-22)

Full Changelog: [v0.134.0...v0.135.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.134.0...v0.135.0)

### Features

* **api:** api update ([da2e449](https://github.com/gumnut-ai/photos-sdk-typescript/commit/da2e449c967c3b81a5516f5d68b034c26907c288))

## 0.134.0 (2026-07-21)

Full Changelog: [v0.133.0...v0.134.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.133.0...v0.134.0)

### Features

* **api:** api update ([8004ad9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8004ad9e0238b21fdc243646959275a19e27dc12))

## 0.133.0 (2026-07-20)

Full Changelog: [v0.132.0...v0.133.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.132.0...v0.133.0)

### Features

* **api:** add endpoints for asset stacks. ([769a474](https://github.com/gumnut-ai/photos-sdk-typescript/commit/769a4748793f9ffa55c4162d3f1a5befa989d3e5))

## 0.132.0 (2026-07-20)

Full Changelog: [v0.131.0...v0.132.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.131.0...v0.132.0)

### Features

* **api:** api update ([8d7dbcd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8d7dbcd205f0e02f2ce3902092fedd46fbfa77a3))

## 0.131.0 (2026-07-20)

Full Changelog: [v0.130.0...v0.131.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.130.0...v0.131.0)

### Features

* **api:** api update ([cb69bf9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cb69bf95e943bf061317cad36ea58123f9bed034))

## 0.130.0 (2026-07-18)

Full Changelog: [v0.129.0...v0.130.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.129.0...v0.130.0)

### Features

* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([e555cdc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e555cdccbd23ed23fe983dc9c53a44b8ff0ecdec))

## 0.129.0 (2026-07-14)

Full Changelog: [v0.128.1...v0.129.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.128.1...v0.129.0)

### Features

* **api:** api update ([4dacc49](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4dacc49bc271c165b4db67713649479e4d7aa400))

## 0.128.1 (2026-07-11)

Full Changelog: [v0.128.0...v0.128.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.128.0...v0.128.1)

### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([d7e3169](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d7e3169f0215af41595b21c21018b7e9ef6fde83))


### Chores

* **internal:** codegen related update ([693b068](https://github.com/gumnut-ai/photos-sdk-typescript/commit/693b06871eda0ac8cd9cadca1568fc3646016c16))

## 0.128.0 (2026-07-03)

Full Changelog: [v0.127.0...v0.128.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.127.0...v0.128.0)

### Features

* **api:** cluster by geo ([1b8899f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1b8899f511c2746becd1e5157a8362fa0ff20c95))

## 0.127.0 (2026-07-02)

Full Changelog: [v0.126.0...v0.127.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.126.0...v0.127.0)

### Features

* **api:** api update ([8f08297](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8f08297d87f3fa171d1442035fc0ae810702a6d0))

## 0.126.0 (2026-07-02)

Full Changelog: [v0.125.0...v0.126.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.125.0...v0.126.0)

### Features

* **api:** api update ([74cfe5d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/74cfe5d372f31ef26adf35cd81ee683377e7da4d))

## 0.125.0 (2026-06-26)

Full Changelog: [v0.124.0...v0.125.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.124.0...v0.125.0)

### Features

* **api:** api update ([34b642e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34b642e73a9274e2e0ecddc20ad42cad9dbb1106))

## 0.124.0 (2026-06-25)

Full Changelog: [v0.123.0...v0.124.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.123.0...v0.124.0)

### Features

* **api:** api update ([d0965a3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d0965a325417c79df72176073ccb93f893360ef0))

## 0.123.0 (2026-06-19)

Full Changelog: [v0.122.1...v0.123.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.122.1...v0.123.0)

### Features

* **api:** api update ([e348702](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e348702951b769eda2c80617101a91aaf22f9bec))

## 0.122.1 (2026-06-17)

Full Changelog: [v0.122.0...v0.122.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.122.0...v0.122.1)

### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([d5c30ae](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d5c30ae4e531f0846c3ab5e760062b1bf4f6f684))

## 0.122.0 (2026-06-16)

Full Changelog: [v0.121.0...v0.122.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.121.0...v0.122.0)

### Features

* **api:** manual updates ([53c0083](https://github.com/gumnut-ai/photos-sdk-typescript/commit/53c0083241ab5e741cdd5653fd3895849c8293a6))

## 0.121.0 (2026-06-15)

Full Changelog: [v0.120.0...v0.121.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.120.0...v0.121.0)

### Features

* **api:** api update ([37b3d91](https://github.com/gumnut-ai/photos-sdk-typescript/commit/37b3d91f36d3eee77b43d44d2e4820be49f21c0c))

## 0.120.0 (2026-06-15)

Full Changelog: [v0.119.0...v0.120.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.119.0...v0.120.0)

### Features

* **api:** api update ([e9e0f3f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e9e0f3fcd11485036bad46ec1aff2a6734ab2228))

## 0.119.0 (2026-06-12)

Full Changelog: [v0.118.0...v0.119.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.118.0...v0.119.0)

### Features

* **api:** api update ([53c4bbe](https://github.com/gumnut-ai/photos-sdk-typescript/commit/53c4bbe7447833e523c0707f70ab6a657a918825))

## 0.118.0 (2026-06-11)

Full Changelog: [v0.117.0...v0.118.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.117.0...v0.118.0)

### Features

* **api:** api update ([ee806f6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ee806f6a6f9235fe01a323e1380990a63180cfcb))

## 0.117.0 (2026-06-11)

Full Changelog: [v0.116.0...v0.117.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.116.0...v0.117.0)

### Features

* **api:** api update ([fcc5c9d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fcc5c9d876c64ccdc5c5580a7a5add776423e79a))

## 0.116.0 (2026-06-10)

Full Changelog: [v0.115.0...v0.116.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.115.0...v0.116.0)

### Features

* **api:** api update ([ebd2da2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ebd2da22fa027f25fce3e4b7b35af16a9ffb234c))

## 0.115.0 (2026-06-10)

Full Changelog: [v0.114.0...v0.115.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.114.0...v0.115.0)

### Features

* **api:** api update ([cf740ec](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cf740ec6f4c17dd49ade8a93371c63fa3c7adfb1))

## 0.114.0 (2026-06-10)

Full Changelog: [v0.113.0...v0.114.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.113.0...v0.114.0)

### Features

* **api:** api update ([e5989b2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e5989b2ef3d83b170d16a681604bc0f50e722569))

## 0.113.0 (2026-06-04)

Full Changelog: [v0.112.0...v0.113.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.112.0...v0.113.0)

### Features

* **api:** api update ([190d487](https://github.com/gumnut-ai/photos-sdk-typescript/commit/190d48782b4fab264e060d0ef628ffb3736f428d))

## 0.112.0 (2026-06-03)

Full Changelog: [v0.111.0...v0.112.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.111.0...v0.112.0)

### Features

* **api:** api update ([921cbbc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/921cbbc272bb60dd77f1d8184cdfa54cb74bee1d))

## 0.111.0 (2026-06-03)

Full Changelog: [v0.110.0...v0.111.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.110.0...v0.111.0)

### Features

* **api:** api update ([55a284b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/55a284b0ae49072c220071d8e8eb784e4d5f9efc))

## 0.110.0 (2026-06-02)

Full Changelog: [v0.109.0...v0.110.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.109.0...v0.110.0)

### Features

* **api:** api update ([f54f481](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f54f481b3c9c476c15dab7832cab71ae2ee622b7))

## 0.109.0 (2026-06-01)

Full Changelog: [v0.108.0...v0.109.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.108.0...v0.109.0)

### Features

* **api:** Add file_data_response ([158a63b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/158a63b0112ce37f1060fff9cd551eebede93d68))

## 0.108.0 (2026-06-01)

Full Changelog: [v0.107.0...v0.108.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.107.0...v0.108.0)

### Features

* **api:** api update ([ae32609](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ae32609c0dd7945a12c23704810938e9213ab5e4))

## 0.107.0 (2026-05-30)

Full Changelog: [v0.106.0...v0.107.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.106.0...v0.107.0)

### Features

* **api:** api update ([4ab8ae2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4ab8ae281bd35a9d7d340588bb4654e1101b8550))

## 0.106.0 (2026-05-27)

Full Changelog: [v0.105.0...v0.106.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.105.0...v0.106.0)

### Features

* **api:** api update ([c48126a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c48126a6e9708bd84b685e01d153538ac0d63c20))

## 0.105.0 (2026-05-21)

Full Changelog: [v0.104.0...v0.105.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.104.0...v0.105.0)

### Features

* **api:** api update ([692443c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/692443c6edf9b0c8e4c682226fd73caa7ab48a47))

## 0.104.0 (2026-05-21)

Full Changelog: [v0.103.0...v0.104.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.103.0...v0.104.0)

### Features

* **api:** manual updates ([5cd6aaf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5cd6aaffe8cc4bec2ae170a801db43e3afdd8a9e))

## 0.103.0 (2026-05-21)

Full Changelog: [v0.102.0...v0.103.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.102.0...v0.103.0)

### Features

* **api:** api update ([74c9373](https://github.com/gumnut-ai/photos-sdk-typescript/commit/74c93738db0ed67e4e8d1b620fb520c5fb252715))

## 0.102.0 (2026-05-21)

Full Changelog: [v0.101.0...v0.102.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.101.0...v0.102.0)

### Features

* **api:** api update ([105f603](https://github.com/gumnut-ai/photos-sdk-typescript/commit/105f6037bc76ebb64c57003aa4cc03314704644f))

## 0.101.0 (2026-05-20)

Full Changelog: [v0.100.1...v0.101.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.100.1...v0.101.0)

### Features

* **api:** api update ([4d71e21](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4d71e210030a594d2d647a036c0d3cbe4a66fedb))

## 0.100.1 (2026-05-19)

Full Changelog: [v0.100.0...v0.100.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.100.0...v0.100.1)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([3cdf218](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3cdf2186438128b0897ada11aa282d8657a878f6))


### Chores

* **tests:** remove redundant File import ([e33343f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e33343fda06372392aef519dde3e5ea60a12026a))

## 0.100.0 (2026-05-18)

Full Changelog: [v0.99.0...v0.100.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.99.0...v0.100.0)

### Features

* **api:** api update ([af06c6a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/af06c6a8dd819a20187b5c4f53bcdab4a320ca90))

## 0.99.0 (2026-05-18)

Full Changelog: [v0.98.0...v0.99.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.98.0...v0.99.0)

### Features

* **api:** library trash/restore endpoints ([4bb90d7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4bb90d75f828d12a5a55c528d5b05a80369d3c97))
* **api:** skip task endpoints ([c164d38](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c164d38ce36fadee03ad75e66fff3c289a7fb2b5))

## 0.98.0 (2026-05-18)

Full Changelog: [v0.97.0...v0.98.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.97.0...v0.98.0)

### Features

* **api:** api update ([d49cf3f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d49cf3f643a148896f2294ade265389ff1cfb1c5))

## 0.97.0 (2026-05-18)

Full Changelog: [v0.96.0...v0.97.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.96.0...v0.97.0)

### Features

* **api:** manual updates ([13f74e5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/13f74e5c42014f23703de611670d069b211751ab))

## 0.96.0 (2026-05-13)

Full Changelog: [v0.95.0...v0.96.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.95.0...v0.96.0)

### Features

* **api:** api update ([3815d2a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3815d2ad8b941fda5b05d94f5e32eea9dfc8ca80))

## 0.95.0 (2026-05-12)

Full Changelog: [v0.94.0...v0.95.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.94.0...v0.95.0)

### Features

* **api:** api update ([bfbd6d4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bfbd6d4095dba6edb6c43244c4531b0f78966184))

## 0.94.0 (2026-05-12)

Full Changelog: [v0.93.0...v0.94.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.93.0...v0.94.0)

### Features

* **api:** api update ([d06c1ed](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d06c1edd9f12faba61bc15295c299f284f13c97f))

## 0.93.0 (2026-05-08)

Full Changelog: [v0.92.0...v0.93.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.92.0...v0.93.0)

### Features

* **api:** api update ([b49c99e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b49c99ee76b3e03453127e865131897b8f5a326f))


### Chores

* redact api-key headers in debug logs ([5b145b7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5b145b7a5f2e7755b20facb7a65e96df484a13c1))

## 0.92.0 (2026-05-07)

Full Changelog: [v0.91.0...v0.92.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.91.0...v0.92.0)

### Features

* **api:** api update ([ced95ff](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ced95fff053473d349aefcc0a37678c0fd204247))

## 0.91.0 (2026-05-07)

Full Changelog: [v0.90.0...v0.91.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.90.0...v0.91.0)

### Features

* **api:** Gumnut ([f24832a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f24832a5b19926a688096745c1fb3d70d48d0019))

## 0.90.0 (2026-05-07)

Full Changelog: [v0.89.0...v0.90.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.89.0...v0.90.0)

### Features

* **api:** update docs url ([2943c0a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2943c0a4cfeab48ad4867eee69cc04f7c0dc83f5))

## 0.89.0 (2026-05-07)

Full Changelog: [v0.88.0...v0.89.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.88.0...v0.89.0)

### Features

* **api:** update api keys endpoints ([ff65533](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ff655333683cb1c2f04266695f7dace6fbf19c8e))

## 0.88.0 (2026-05-07)

Full Changelog: [v0.87.0...v0.88.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.87.0...v0.88.0)

### Features

* **api:** api update ([a209950](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a209950e5ca616e50337a7ed1783e3c047472854))

## 0.87.0 (2026-05-06)

Full Changelog: [v0.86.0...v0.87.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.86.0...v0.87.0)

### Features

* **api:** more apis ([89e3e90](https://github.com/gumnut-ai/photos-sdk-typescript/commit/89e3e901f0f1d0eebb9ddc8c610d8beda6dd67eb))

## 0.86.0 (2026-05-06)

Full Changelog: [v0.85.0...v0.86.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.85.0...v0.86.0)

### Features

* **api:** api update ([af5f1f9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/af5f1f920be84934927d847215479f4844630931))

## 0.85.0 (2026-05-04)

Full Changelog: [v0.84.0...v0.85.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.84.0...v0.85.0)

### Features

* **api:** api update ([4ccc367](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4ccc367986f983684898f8c425ba804a29fab389))

## 0.84.0 (2026-05-04)

Full Changelog: [v0.83.0...v0.84.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.83.0...v0.84.0)

### Features

* **api:** api update ([1c92c6d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1c92c6d17edaa844fcf633381b6273a976b1f713))

## 0.83.0 (2026-05-02)

Full Changelog: [v0.82.0...v0.83.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.82.0...v0.83.0)

### Features

* **api:** api update ([bf74c6d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bf74c6dcf2e7ebe25f815a447da0bedb39761f81))

## 0.82.0 (2026-04-30)

Full Changelog: [v0.81.0...v0.82.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.81.0...v0.82.0)

### Features

* **api:** api update ([aa2ef0c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/aa2ef0c32d3f22be964f9654b0cb593de54a3f6e))

## 0.81.0 (2026-04-29)

Full Changelog: [v0.80.0...v0.81.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.80.0...v0.81.0)

### Features

* **api:** api update ([4c4539f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4c4539fd1ac65e6c5644df129060b337299d1285))

## 0.80.0 (2026-04-29)

Full Changelog: [v0.79.0...v0.80.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.79.0...v0.80.0)

### Features

* **api:** api update ([ea7b3d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ea7b3d8b39b2cffec9dc5d3d52b253a081eaaf1b))


### Chores

* **format:** run eslint and prettier separately ([fadaf0a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fadaf0ad3d284ddbeaccdee5397ddb6aaa39110d))

## 0.79.0 (2026-04-28)

Full Changelog: [v0.78.0...v0.79.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.78.0...v0.79.0)

### Features

* **api:** add people merge endpoint ([674b2a1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/674b2a1bf2761915337ab802d2b0caad97ee4eec))

## 0.78.0 (2026-04-28)

Full Changelog: [v0.77.0...v0.78.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.77.0...v0.78.0)

### Features

* support setting headers via env ([08bb563](https://github.com/gumnut-ai/photos-sdk-typescript/commit/08bb563b41d60ae40aaec59c44c3f658a203266c))


### Chores

* **internal:** codegen related update ([7e2b6b7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7e2b6b74ab601ffac9c242093827787a9b9c1a6d))

## 0.77.0 (2026-04-24)

Full Changelog: [v0.76.0...v0.77.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.76.0...v0.77.0)

### Features

* **api:** api update ([423ef18](https://github.com/gumnut-ai/photos-sdk-typescript/commit/423ef18efcb5cb1bd35b96f91bf0d1421e501635))

## 0.76.0 (2026-04-23)

Full Changelog: [v0.75.0...v0.76.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.75.0...v0.76.0)

### Features

* **api:** api update ([fbe4696](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fbe4696f76c0384a61c2c73d5dc89c414f1a4b35))


### Chores

* **internal:** more robust bootstrap script ([266a34a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/266a34a55e50baa86091c935b73515bf03f53e44))

## 0.75.0 (2026-04-21)

Full Changelog: [v0.74.0...v0.75.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.74.0...v0.75.0)

### Features

* **api:** api update ([2628e0f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2628e0f763d152120cc4935098c7590516964707))

## 0.74.0 (2026-04-20)

Full Changelog: [v0.73.0...v0.74.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.73.0...v0.74.0)

### Features

* **api:** api update ([28ddbde](https://github.com/gumnut-ai/photos-sdk-typescript/commit/28ddbde251fff858fe84d59233d94ae4b4f95de9))

## 0.73.0 (2026-04-17)

Full Changelog: [v0.72.0...v0.73.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.72.0...v0.73.0)

### Features

* **api:** api update ([1a2c32b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1a2c32b9578fd377314e2711e5399fd2e6c10b56))

## 0.72.0 (2026-04-15)

Full Changelog: [v0.71.0...v0.72.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.71.0...v0.72.0)

### Features

* **api:** api update ([1a090fe](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1a090fecd120655eec480830a20106e25c52c32c))

## 0.71.0 (2026-04-15)

Full Changelog: [v0.70.0...v0.71.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.70.0...v0.71.0)

### Features

* **api:** api update ([8041b48](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8041b4817eb5ca8c37a63a656a4cecd74cc6908f))

## 0.70.0 (2026-04-14)

Full Changelog: [v0.69.0...v0.70.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.69.0...v0.70.0)

### Features

* **api:** api update ([75bf240](https://github.com/gumnut-ai/photos-sdk-typescript/commit/75bf2409318709ba11ae29a56c412a6289e5715e))


### Chores

* **internal:** codegen related update ([c50bd8d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c50bd8d8f88b8332ce62be3990fd5f1ac2aff636))
* **internal:** codegen related update ([7ac07d9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7ac07d937b600d2ada5c4a867eca73477df647d4))

## 0.69.0 (2026-04-02)

Full Changelog: [v0.68.0...v0.69.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.68.0...v0.69.0)

### Features

* **api:** api update ([8f0406d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8f0406d9a752a3a567725a8394c8b9508efcceb3))

## 0.68.0 (2026-04-01)

Full Changelog: [v0.67.1...v0.68.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.67.1...v0.68.0)

### Features

* **api:** api update ([22b0bdb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/22b0bdb49d46f9a09299fb6edea26b2d56015443))

## 0.67.1 (2026-04-01)

Full Changelog: [v0.67.0...v0.67.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.67.0...v0.67.1)

### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([ae632a9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ae632a998caeedebeae5e4a1b02d814576b961f6))

## 0.67.0 (2026-03-31)

Full Changelog: [v0.66.0...v0.67.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.66.0...v0.67.0)

### Features

* **api:** api update ([1d486b5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1d486b5c61c44986db269da67079fcd99f4c3748))

## 0.66.0 (2026-03-30)

Full Changelog: [v0.65.0...v0.66.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.65.0...v0.66.0)

### Features

* **api:** api update ([adae86a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/adae86aeeb421369e3c916d86635fe6fd61fb7b9))


### Chores

* **internal:** codegen related update ([84c19db](https://github.com/gumnut-ai/photos-sdk-typescript/commit/84c19db8894bb87ac12305a5f73771ef3521c74e))

## 0.65.0 (2026-03-25)

Full Changelog: [v0.64.0...v0.65.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.64.0...v0.65.0)

### Features

* **api:** api update ([9726e20](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9726e207f5a38eaa6e7667a94df3a17845db13c6))


### Chores

* **ci:** skip lint on metadata-only changes ([25577f4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/25577f44bd7c1a8da174684b1344bee2c894792a))
* **internal:** update gitignore ([49602f0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/49602f0fbf94a8b688823fb925ad1395effadc50))

## 0.64.0 (2026-03-23)

Full Changelog: [v0.63.0...v0.64.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.63.0...v0.64.0)

### Features

* **api:** api update ([107c0e0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/107c0e0aaea614d34f80bcd2c092ed5072139b23))

## 0.63.0 (2026-03-23)

Full Changelog: [v0.62.0...v0.63.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.62.0...v0.63.0)

### Features

* **api:** api update ([9288a0b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9288a0b3f488406fa351445fbbf26b77b2cad4fd))

## 0.62.0 (2026-03-23)

Full Changelog: [v0.61.0...v0.62.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.61.0...v0.62.0)

### Features

* **api:** api update ([e733082](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e73308276927552902d61b482acb86b048ed09e4))

## 0.61.0 (2026-03-18)

Full Changelog: [v0.60.0...v0.61.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.60.0...v0.61.0)

### Features

* **api:** api update ([c0ff93c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c0ff93cee0a6cbb73b8d695e95c5071202188c23))

## 0.60.0 (2026-03-18)

Full Changelog: [v0.59.0...v0.60.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.59.0...v0.60.0)

### Features

* **api:** api update ([5ed875b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5ed875b658a6869be93e7764c022b1bf433656df))

## 0.59.0 (2026-03-18)

Full Changelog: [v0.58.0...v0.59.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.58.0...v0.59.0)

### Features

* **api:** api update ([0d674a8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0d674a81916ff3eee3ac8d630aff7ed48ad6f6e9))


### Chores

* **internal:** tweak CI branches ([bd12ae5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bd12ae531aead710f48b25ba62545a67382aa70a))

## 0.58.0 (2026-03-13)

Full Changelog: [v0.57.0...v0.58.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.57.0...v0.58.0)

### Features

* **api:** suggested addition to models ([2aea169](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2aea16991949eef12386c6a6d91db9cd041b24b0))


### Chores

* **internal:** update dependencies to address dependabot vulnerabilities ([2a70c45](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2a70c451d701ddbe94b446512e9596ad86eafbe0))

## 0.57.0 (2026-03-09)

Full Changelog: [v0.56.1...v0.57.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.56.1...v0.57.0)

### Features

* **api:** added /api/assets/counts ([d505f8f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d505f8f322743b6fbf1e3d6f3e8ceeaa7596704b))

## 0.56.1 (2026-03-07)

Full Changelog: [v0.56.0...v0.56.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.56.0...v0.56.1)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([51f8832](https://github.com/gumnut-ai/photos-sdk-typescript/commit/51f8832c7698e0d4ed0d55fa3be4d605b4c4336e))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([797adcb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/797adcb9a3eb0cb44ef22c8b8a0e24974280ce07))
* **internal:** codegen related update ([a849888](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a8498887b5ef4bbc705dcdd6af0f03e879bb1025))
* **internal:** move stringifyQuery implementation to internal function ([4aa818d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4aa818d23813c0105dcc9a66189f45815dda4101))
* update placeholder string ([08112c9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/08112c97eed13d9b547b75aeec78199e7443bfce))

## 0.56.0 (2026-02-25)

Full Changelog: [v0.55.1...v0.56.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.55.1...v0.56.0)

### Features

* **api:** api update ([1249f68](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1249f6848dfefd85f0492ec09eddd23763e99caf))

## 0.55.1 (2026-02-24)

Full Changelog: [v0.55.0...v0.55.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.55.0...v0.55.1)

### Bug Fixes

* **docs/contributing:** correct pnpm link command ([6a85b12](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6a85b12895ba91ca727a060aa6902e61ae1eb89f))

## 0.55.0 (2026-02-22)

Full Changelog: [v0.54.0...v0.55.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.54.0...v0.55.0)

### Features

* **api:** add ExifResponse ([4e1a89b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4e1a89b3757663f2f4cdbefedbccdabc7e772210))
* **api:** new events ([d623958](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d623958bdda3ad99aa6dc0e4f67fb9a2431660f8))
* **api:** remove events v2 ([368c9bc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/368c9bc6c2344ff045773e06a754db6154dfae28))


### Bug Fixes

* **internal:** skip tests that depend on mock server ([13f8355](https://github.com/gumnut-ai/photos-sdk-typescript/commit/13f8355b792c76c1e7f2a07141a2c7a546283aef))


### Chores

* **internal:** remove mock server code ([1fe47b9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1fe47b956e1503536d08709751bf1ae1bc1100c8))
* update mock server docs ([c01b15a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c01b15a00a4ca7bd74c7e0cc98f25eab3167ca05))

## 0.54.0 (2026-02-19)

Full Changelog: [v0.53.0...v0.54.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.53.0...v0.54.0)

### Features

* **api:** api update ([6dd7f25](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6dd7f25755ec89dad4c9cdea2475e6a9cb405df9))

## 0.53.0 (2026-02-18)

Full Changelog: [v0.52.1...v0.53.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.52.1...v0.53.0)

### Features

* **api:** api update ([fa66fc1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fa66fc1075b535ec8f381f8a4af630b9503e6006))


### Chores

* **internal/client:** fix form-urlencoded requests ([ff2e719](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ff2e7195077ee274fc54d761e2c99bb6b6b681c8))
* update SDK settings ([89c4afd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/89c4afd8b02d4a4fa9dc12483cd60a9f83fd50ca))
* update SDK settings ([a819a51](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a819a5122090573246906988a2c03548074316af))

## 0.52.1 (2026-02-17)

Full Changelog: [v0.52.0...v0.52.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.52.0...v0.52.1)

### Chores

* update SDK settings ([894010e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/894010e8000f5e1867803d892c509426e60d0d60))

## 0.52.0 (2026-02-17)

Full Changelog: [v0.51.0...v0.52.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.51.0...v0.52.0)

### Features

* **api:** manual updates ([eca8f5b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/eca8f5b55c26085a668c7853204cf5ef98d885a8))

## 0.51.0 (2026-02-17)

Full Changelog: [v0.50.0...v0.51.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.50.0...v0.51.0)

### Features

* **api:** dedicated album_assets endpoint with pagination ([92138b5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/92138b5fd0242cc079dc95f429a35ca5d400aee6))

## 0.50.0 (2026-02-12)

Full Changelog: [v0.49.0...v0.50.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.49.0...v0.50.0)

### Features

* **api:** manual updates ([6d42732](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6d42732a523450634342b23cbc89851c3b8feab7))


### Chores

* **internal:** avoid type checking errors with ts-reset ([8a8ec32](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8a8ec32d659fb917cf28b603f9030bf7fe24548e))

## 0.49.0 (2026-02-11)

Full Changelog: [v0.48.0...v0.49.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.48.0...v0.49.0)

### Features

* **api:** api update ([66b6845](https://github.com/gumnut-ai/photos-sdk-typescript/commit/66b6845fc7eabf9066011c7cd11cc62811955d0e))

## 0.48.0 (2026-02-11)

Full Changelog: [v0.47.0...v0.48.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.47.0...v0.48.0)

### Features

* **api:** manual updates ([d1ab216](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d1ab216f41f9c99731d09fca99021df9524ce89f))

## 0.47.0 (2026-02-11)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.46.0...v0.47.0)

### Features

* **api:** manual updates ([cd567fd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cd567fd409636a7eb14c48f979edd033a237838f))

## 0.46.0 (2026-02-11)

Full Changelog: [v0.45.2...v0.46.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.45.2...v0.46.0)

### Features

* **api:** api update ([9ad859a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9ad859a4b494cd754a1b6aa678f2791f5595a1d0))
* **api:** api update ([9c17b1f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9c17b1f668f6bb54092d8005a60bc4ed955486f6))
* **api:** remove mcp server ([a4535dd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a4535dd981e8b3e1c6a90f7ebee37d85da0fc071))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([765d5eb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/765d5eb3a44186e01d303848f4b0669f0b5dbd3c))
* **client:** avoid removing abort listener too early ([a5b8a5a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a5b8a5a6ff038bcf397a4f66ab5847e1f2870c3b))


### Chores

* **client:** do not parse responses with empty content-length ([97247b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/97247b49b0df7cf0e288f705b0236f78b5f275b1))
* **client:** restructure abort controller binding ([29a0d13](https://github.com/gumnut-ai/photos-sdk-typescript/commit/29a0d1343dc5e099a69bc7054caf733009d6d517))
* **internal:** fix pagination internals not accepting option promises ([7242f89](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7242f894fb8cb512c599097f7dc81f9c63579d76))
* **mcp:** up tsconfig lib version to es2022 ([9f14bf0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9f14bf0f9aed7668fe2947b095fa0580a33dcc74))

## 0.45.2 (2026-01-29)

Full Changelog: [v0.45.1...v0.45.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.45.1...v0.45.2)

### Bug Fixes

* **docs:** fix mcp installation instructions for remote servers ([5d44087](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5d4408775c7f0b76496e16f70b3cfc88661fc35c))


### Chores

* **internal:** upgrade wrangler version ([89872b9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/89872b94b0a147738c1510c564f897b24772b3b0))

## 0.45.1 (2026-01-28)

Full Changelog: [v0.45.0...v0.45.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.45.0...v0.45.1)

### Bug Fixes

* **mcp:** allow falling back for required env variables ([7e752e2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7e752e2e58689d10a1b07f7c86093aedc193a001))


### Chores

* **internal:** codegen related update ([c4877d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c4877d82db2e75c3338bf11a1656dc329d83a949))

## 0.45.0 (2026-01-28)

Full Changelog: [v0.44.3...v0.45.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.44.3...v0.45.0)

### Features

* **api:** api update ([7f89ae5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7f89ae516c65fcf87da9ac7d9218c64047c582f5))


### Chores

* **ci:** upgrade `actions/github-script` ([81aecd1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/81aecd1e7119a5dc81ecae0ffedeae5239227171))
* fix typo in descriptions ([fa91b4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fa91b4a8ace848bf2ed7e147263e3155dd9a4535))
* **internal:** bump MCP dependencies ([0deb299](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0deb299823f9cd43e9d416b5fc6c91f00473a850))
* **internal:** codegen related update ([2a614c6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2a614c6533cb9a56855f9d778d5695eeb0444527))
* **internal:** codegen related update ([eb2cf02](https://github.com/gumnut-ai/photos-sdk-typescript/commit/eb2cf02f15929df343280ff1ee88a1741be85c13))
* **internal:** codegen related update ([88223d1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/88223d1eff624369ab98943fe882cf2bdb903218))
* **internal:** codegen related update ([28031bc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/28031bc2f7b441cb327c5d63963c261cfd767d47))
* **internal:** update `actions/checkout` version ([6b032fb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6b032fb20183f65896f009c02062bf5ebfd0a0c8))
* **internal:** update lock file ([b9ec80c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b9ec80c2f0daf1039b2b283190f5a53faa48fb93))
* **internal:** upgrade babel, qs, js-yaml ([d106484](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d1064846fed13c747c917f283d97c685059a844e))
* **mcp:** add intent param to execute tool ([70701f3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/70701f38643d50e8912468586a91cacffe1b5818))
* **mcp:** pass intent param to execute handler ([b155555](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b155555a3cf6e9670e56caea7bbc7a3034e86dc7))
* **mcp:** upgrade dependencies ([2d5c0e2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2d5c0e2f8d21646aa187169c7c44f89b8d19d458))

## 0.44.3 (2026-01-09)

Full Changelog: [v0.44.2...v0.44.3](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.44.2...v0.44.3)

### Bug Fixes

* **mcp:** update code tool prompt ([7769ec2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7769ec24229eda58578ad9466677cad6b083f4f8))

## 0.44.2 (2026-01-07)

Full Changelog: [v0.44.1...v0.44.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.44.1...v0.44.2)

### Bug Fixes

* **mcp:** fix options parsing ([58c57ce](https://github.com/gumnut-ai/photos-sdk-typescript/commit/58c57ce23d90fc76495975ee0cb6b75ae2c2d0a3))

## 0.44.1 (2026-01-07)

Full Changelog: [v0.44.0...v0.44.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.44.0...v0.44.1)

### Bug Fixes

* **mcp:** update cloudflare worker host page ([e625cf5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e625cf5aa38fd671de36bc526507a079c96866d5))


### Chores

* break long lines in snippets into multiline ([d00440c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d00440c8d997eabed35102f322c292aa0793b139))

## 0.44.0 (2026-01-06)

Full Changelog: [v0.43.1...v0.44.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.43.1...v0.44.0)

### Features

* **api:** api update ([ad8e0b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ad8e0b496533feebde962a5ed4689bf33003ec7d))

## 0.43.1 (2026-01-06)

Full Changelog: [v0.43.0...v0.43.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.43.0...v0.43.1)

### Bug Fixes

* **mcp:** correct code tool api output types ([2a26905](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2a269053e27c8e2743088706c92be110a520c2a6))


### Chores

* **internal:** codegen related update ([f371ba0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f371ba0008d9047a3b5539e416cdee3f04048a27))


### Documentation

* prominently feature MCP server setup in root SDK readmes ([457eae8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/457eae857115126c0e5774641c896f263ef9b07b))

## 0.43.0 (2025-12-24)

Full Changelog: [v0.42.0...v0.43.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.42.0...v0.43.0)

### Features

* **api:** manual updates ([1a5d89a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1a5d89a556a10aebfdc1700c704cdc8183777afa))

## 0.42.0 (2025-12-24)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.41.0...v0.42.0)

### Features

* **api:** manual updates ([8b8d3f7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b8d3f76addaf27bd4df19b993d513866a1d0df7))

## 0.41.0 (2025-12-24)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.40.0...v0.41.0)

### Features

* **api:** manual updates ([cd3f0be](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cd3f0be8dbc50169131e129fe64e6c899b446987))

## 0.40.0 (2025-12-23)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.39.0...v0.40.0)

### Features

* **api:** add events endpoint ([c301a10](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c301a10ccab772a7dc1fcd8d0d9e5d29bd46ff2d))

## 0.39.0 (2025-12-23)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.38.0...v0.39.0)

### Features

* **api:** api update ([fef4341](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fef4341cf0fdb29a6d7e8b6ff6fe0eec5af8eb0a))

## 0.38.0 (2025-12-19)

Full Changelog: [v0.37.3...v0.38.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.37.3...v0.38.0)

### ⚠ BREAKING CHANGES

* **mcp:** remove deprecated tool schemes
* **mcp:** **Migration:** To migrate, simply modify the command used to invoke the MCP server. Currently, the only supported tool scheme is code mode. Now, starting the server with just `node /path/to/mcp/server` or `npx package-name` will invoke code tools: changing your command to one of these is likely all you will need to do.

### Features

* **api:** api update ([bdb0c6b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bdb0c6b308e43a89c9e27a992397cf1007b5c473))


### Chores

* **mcp:** remove deprecated tool schemes ([ddc129d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ddc129d3010389c951d93907d43427d076170b9a))

## 0.37.3 (2025-12-18)

Full Changelog: [v0.37.2...v0.37.3](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.37.2...v0.37.3)

### Bug Fixes

* **mcp:** pass base url to code tool ([0b51181](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0b511817da61ebe28c38b8623c486398425e179c))

## 0.37.2 (2025-12-11)

Full Changelog: [v0.37.1...v0.37.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.37.1...v0.37.2)

### Bug Fixes

* **mcp:** add client instantiation options to code tool ([bc5996a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bc5996a6e46823e71e35d1990e5b1ca0f417205f))


### Chores

* **internal:** codegen related update ([1d56c4c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1d56c4c9d67d62dded446813396c698f462082b7))
* **mcp:** update lockfile ([129c47d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/129c47d4725c6c06ddaf80c0da3531e0b71b7bcd))

## 0.37.1 (2025-12-06)

Full Changelog: [v0.37.0...v0.37.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.37.0...v0.37.1)

### Bug Fixes

* **mcp:** correct code tool API endpoint ([e416fa4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e416fa48eddfd21dcd44255fca87c72d51096d1c))


### Chores

* **internal:** codegen related update ([a49f185](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a49f1859817e804c0f1a450335b8582a58bd0b49))

## 0.37.0 (2025-12-06)

Full Changelog: [v0.36.0...v0.37.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.36.0...v0.37.0)

### Features

* **mcp:** handle code mode calls in the Stainless API ([a8e1ed3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a8e1ed353875f448cdbb4a63f53da84654e95168))


### Bug Fixes

* **mcp:** return correct lines on typescript errors ([654eac3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/654eac3414f67617d34c0756aab09db18795988b))

## 0.36.0 (2025-12-05)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.35.0...v0.36.0)

### Features

* **api:** manual updates ([6aacf6e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6aacf6edd3968fd190766e185bd23be4fdf088d4))
* **mcp:** add typescript check to code execution tool ([73b6f87](https://github.com/gumnut-ai/photos-sdk-typescript/commit/73b6f876829616683fddeaf4de7db98dca182022))


### Chores

* use latest @modelcontextprotocol/sdk ([c7ea2f9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c7ea2f95b4f421ab6a5a0f45c0487c71ad322fe5))

## 0.35.0 (2025-12-04)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.34.0...v0.35.0)

### Features

* **api:** manual updates ([9d39dcb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9d39dcb4738271b08584cb5cf163937f2dba163b))

## 0.34.0 (2025-12-04)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.33.0...v0.34.0)

### Features

* **api:** api update ([c5dd542](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5dd5426d58434fedeb7e1b3abdfcf7d4a4b94c5))
* **mcp:** return logs on code tool errors ([c795fdb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c795fdbc25ce9da8a3270f7a95ac4c7242f54d3f))


### Chores

* **internal:** upgrade eslint ([bc050d7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bc050d7610230f2e733e15c038bb0f089bdb78fe))

## 0.33.0 (2025-12-02)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.32.0...v0.33.0)

### Features

* **mcp:** add detail field to docs search tool ([94b1254](https://github.com/gumnut-ai/photos-sdk-typescript/commit/94b1254a2b47fbc220af5d3cc8377d1e0c12168b))


### Bug Fixes

* **mcp:** return tool execution error on api error ([db594bc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/db594bc54a737bd7cf43a56a90b9eebe2fff02e2))


### Chores

* **client:** fix logger property type ([9b7a7ae](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9b7a7ae9b1cab1564cf11aa9f6cc7f172a68d151))

## 0.32.0 (2025-11-20)

Full Changelog: [v0.31.0...v0.32.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.31.0...v0.32.0)

### Features

* **api:** manual updates ([f544e84](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f544e844d1b8a3fa3642fe5211ca3711c76d80cd))

## 0.31.0 (2025-11-14)

Full Changelog: [v0.30.1...v0.31.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.30.1...v0.31.0)

### Features

* **api:** manual updates ([c5fb624](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5fb6249549438047823e0ef22160784889abb14))


### Chores

* **mcp:** upgrade jq-web ([a0e4371](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a0e4371303972a259e55c174652421984bab22e6))

## 0.30.1 (2025-11-13)

Full Changelog: [v0.30.0...v0.30.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.30.0...v0.30.1)

### Bug Fixes

* **mcp:** return tool execution error on jq failure ([545c70b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/545c70bd05059284e5b2c17d39e07483d5912ba6))

## 0.30.0 (2025-11-11)

Full Changelog: [v0.29.1...v0.30.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.29.1...v0.30.0)

### Features

* **mcp:** enable optional code execution tool on http mcp servers ([4d68b81](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4d68b81ee5e56d6e98d7743ba0389963dbcb1c67))


### Bug Fixes

* **mcp:** use raw responses for binary content ([cb5b82c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cb5b82ca7c84b041637b1e61a882005a2fd40f89))


### Chores

* **internal:** codegen related update ([fe20198](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fe20198d44a653cc0518d9dadf8a41b9433f7aec))
* **internal:** codegen related update ([2856d99](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2856d9945aff2d1aed3acff9e205310044455ed0))
* **internal:** grammar fix (it's -&gt; its) ([5b60196](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5b60196dcdd7e690a3ecb778a9b2726a5cb5507f))
* mcp code tool explicit error message when missing a run function ([68ca8b0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/68ca8b0ae27a7f0288300284c6c169060db6a564))
* **mcp:** add friendlier MCP code tool errors on incorrect method invocations ([34876f2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34876f259372af8c7621f9d570af2a05b9b9e66e))
* **mcp:** add line numbers to code tool errors ([b5d0865](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b5d0865567bbd0b480d45888680addbbe04e0cb0))
* **mcp:** clarify http auth error ([8da5659](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8da565988384c850bf51cd55b05101c062c6ad18))
* use structured error when code execution tool errors ([ce84449](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ce84449873b0bf20b39bcc408f2046fb11e3aa35))


### Documentation

* **mcp:** add a README button for one-click add to Cursor ([b29045f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b29045fe159bef7d4b868bdc3cc2419555b3c442))
* **mcp:** add a README link to add server to VS Code or Claude Code ([ae22782](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ae2278295edfbb6ba6caff8404694745b6abee3d))

## 0.29.1 (2025-10-31)

Full Changelog: [v0.29.0...v0.29.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.29.0...v0.29.1)

### Bug Fixes

* **mcpb:** pin @anthropic-ai/mcpb version ([3363a19](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3363a19a4082b3db0bd419bb6ab35ce5508805e6))

## 0.29.0 (2025-10-25)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.28.0...v0.29.0)

### Features

* **api:** manual updates ([beadadf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/beadadf0590b3b48759147195cf1f94bc4ce189b))

## 0.28.0 (2025-10-25)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.27.0...v0.28.0)

### Features

* **api:** manual updates ([a2fcb76](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a2fcb76af4fc01b92776464928e20e7469b18b6d))

## 0.27.0 (2025-10-24)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.26.0...v0.27.0)

### Features

* **api:** manual updates ([ef03220](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ef032200f32c59f6439e446e651dd10f4567f541))

## 0.26.0 (2025-10-14)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.25.0...v0.26.0)

### Features

* **api:** api update ([77f0ead](https://github.com/gumnut-ai/photos-sdk-typescript/commit/77f0ead330c857f6c34209e938aff1c3d0d2b1eb))

## 0.25.0 (2025-10-14)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([e5a8f4f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e5a8f4f5772b842a4dfb4f3b160a4be94bb3da93))

## 0.24.0 (2025-10-11)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.23.0...v0.24.0)

### Features

* **api:** api update ([8d6b255](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8d6b255130b152670d3cb4b74966e46e3f932f8a))

## 0.23.0 (2025-10-10)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.22.0...v0.23.0)

### Features

* **api:** api update ([0d2c018](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0d2c0185e790b3c3fddf5ec59d53da94b8dcccdd))


### Chores

* extract some types in mcp docs ([7808738](https://github.com/gumnut-ai/photos-sdk-typescript/commit/78087387fa079d3d9656c775f1dce1f25b9e4f05))
* **internal:** remove .eslintcache ([b436951](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b4369516a353751de16f91d561190143a7018c14))
* **internal:** use npm pack for build uploads ([3b24fc0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3b24fc0c6111de99b46e9e1472d91cec8dec841b))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([ca8f043](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ca8f043622b107e86c2e88f486a6fa4e3c97f9b1))

## 0.22.0 (2025-09-30)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.21.0...v0.22.0)

### Features

* **mcp:** add option for including docs tools ([d21914b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d21914baaddf152a6434d66b168c2fd037ba7488))
* **mcp:** enable experimental docs search tool ([867c858](https://github.com/gumnut-ai/photos-sdk-typescript/commit/867c858af783f42a034cfb83a48f7de03e653c0d))


### Bug Fixes

* **mcp:** fix cli argument parsing logic ([ba0fc37](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ba0fc37e425af3eaf5d379a2165c44d207ac507d))
* **mcp:** resolve a linting issue in server code ([a8eaf00](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a8eaf009115bc5bd8fb142844c07a08f64594a21))


### Performance Improvements

* faster formatting ([bc1a776](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bc1a776d03bb80c7c45bcae14ce806ae14dd06a1))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([23648ed](https://github.com/gumnut-ai/photos-sdk-typescript/commit/23648eda4f5c40e81e9cdaff2ab4a457c62597bf))
* **internal:** codegen related update ([dec4bd8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dec4bd87a837b9192f8e1bdf7aa7b219b597a5e2))
* **internal:** fix incremental formatting in some cases ([d3b07b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d3b07b418f0018d362b0957937a962fec1e28ad7))
* **internal:** ignore .eslintcache ([6e2fe8f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6e2fe8f79155962d542a84bdd2e94d429fbc95bc))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([3fb35b6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3fb35b6a3380b416a83722733971e5e329b14844))
* **mcp:** allow pointing `docs_search` tool at other URLs ([00f5c3f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/00f5c3f1948c452affb42db68e55baad290878a5))
* update lockfile ([a088e49](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a088e495e9772e443f3a545baafe780a1e1abe1c))

## 0.21.0 (2025-09-19)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.20.0...v0.21.0)

### Features

* **api:** add POST endpoint for /api/search ([a919582](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a919582976207a9ffb729b147abec03b6ae626cb))

## 0.20.0 (2025-09-19)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([2a90587](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2a905878e61f4938c6f02e6f3daa2f53a2ca2b8e))
* **mcp:** add docs search tool ([75c44ea](https://github.com/gumnut-ai/photos-sdk-typescript/commit/75c44ea5c2f5c6e1c7b3aeb304154f22626e0ce3))


### Chores

* **codegen:** internal codegen update ([0889d13](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0889d13d917221c7e0816f3fe3314c84edbbb0ed))
* **internal:** gitignore .mcpb files ([63dce46](https://github.com/gumnut-ai/photos-sdk-typescript/commit/63dce46015632c830fa690f04a3fab7c45cca832))

## 0.19.0 (2025-09-18)

Full Changelog: v0.18.4...v0.19.0

### Features

* **api:** add libraries endpoint ([01922c6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/01922c6cb99e8846729c37872b558071fa47f5bb))
* **api:** add library create endpoint ([b9aea33](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b9aea337608c574f9529192a0c0007fe877d27da))
* **api:** api update ([617224a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/617224a8a60953200e1b934100fd390454c28e59))
* **api:** api update ([e98ebe7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e98ebe75f2a3424a30bcd7eb1d20fa0ce3adff0a))
* **api:** api update ([f1d6dfd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f1d6dfdba4fda06b404f44341fde2752d91d256e))
* **api:** api update ([70d7c9d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/70d7c9dfaef501c05be9088d9306ea76eaec2279))
* **api:** api update ([b595ab4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b595ab466f4d1b7c6795c2a8acfcded34beaebee))
* **api:** api update ([5691484](https://github.com/gumnut-ai/photos-sdk-typescript/commit/56914840bc129cf4045bff7efbc0237f84fdb199))
* **api:** api update ([7c1d93e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7c1d93e49b792d3fb39fda2d5d77e64d5ece6ab4))
* **api:** api update ([c08bc5c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c08bc5c1f4ebcccb8edf986bf9963c26012943eb))
* **api:** api update ([e807277](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e80727774ebacf811a614cca9d0d353391ba9001))
* **api:** api update ([382c492](https://github.com/gumnut-ai/photos-sdk-typescript/commit/382c492904658cc787c92eefd87f2308e2d5d67c))
* **api:** api update ([faa5c20](https://github.com/gumnut-ai/photos-sdk-typescript/commit/faa5c20a9b5ac62b70a6325840cb8d9b786ba058))
* **api:** api update ([2479889](https://github.com/gumnut-ai/photos-sdk-typescript/commit/247988901dfc4556fc04c02fc540e336d58a6bb4))
* **api:** api update ([c423009](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c4230096faeba10ffa02ee51d7287126fbafcf6f))
* **api:** api update ([7f15885](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7f158855152418291a6da3b0e5c69302d8fb3007))
* **api:** api update ([1f82edc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1f82edc7c1bdd3e3e59b5bfb4044798a685d49db))
* **api:** manual updates ([75dae06](https://github.com/gumnut-ai/photos-sdk-typescript/commit/75dae06d00ac1bb2dffaa24fbcac0462a49c5629))
* **api:** rename photos to gumnut ([94247c5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/94247c55713968940cc37efa9f608529a25b3731))
* **api:** update via SDK Studio ([00e2f06](https://github.com/gumnut-ai/photos-sdk-typescript/commit/00e2f068c395ba33a4fd3d80d81cc7d6a9c47063))
* **api:** update via SDK Studio ([89cf910](https://github.com/gumnut-ai/photos-sdk-typescript/commit/89cf9109f52913104f6ce00f70a7819d7afd7901))
* **api:** update via SDK Studio ([fcd5e93](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fcd5e9344e3e6fd8038310beb2fdea87f04f0c6a))
* **api:** update via SDK Studio ([200e8ec](https://github.com/gumnut-ai/photos-sdk-typescript/commit/200e8ec1cad685345dc6d96d6d947a9c047fba25))
* **api:** update via SDK Studio ([972a488](https://github.com/gumnut-ai/photos-sdk-typescript/commit/972a488cb3a570ae1c4ac0956915d64efd183488))
* **api:** update via SDK Studio ([3d2b8eb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3d2b8ebd26a27108403397417ab09786be816c82))
* **api:** update via SDK Studio ([35dd583](https://github.com/gumnut-ai/photos-sdk-typescript/commit/35dd583961eb32919578051b3b8362d8466ab403))
* **api:** update via SDK Studio ([322bace](https://github.com/gumnut-ai/photos-sdk-typescript/commit/322bace2457b27f13ddb9860c4d06d5d8f6932c0))
* **api:** update via SDK Studio ([e687dd0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e687dd0dcae140441192d453d2f0b74a6cfee5b0))
* **api:** update via SDK Studio ([dbd31c5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dbd31c577d0b906efbd05299c7ccd84ac9d89695))
* **api:** update via SDK Studio ([3fe8a4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3fe8a4a5016355e2a476f54a80a9c751492fe68e))
* **api:** update via SDK Studio ([a2d1be9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a2d1be9a8fc81d4482836ad5bde9da68da527c8e))
* **api:** update via SDK Studio ([b00ae4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b00ae4a7832bbb16e6c5bbdee59ae3b76598e928))
* **api:** update via SDK Studio ([84d7c48](https://github.com/gumnut-ai/photos-sdk-typescript/commit/84d7c48dca590455441d441778c8ddb7e95f5eea))
* **api:** update via SDK Studio ([289e390](https://github.com/gumnut-ai/photos-sdk-typescript/commit/289e3903c154e709ebb407d3a1383b9daa1aca62))
* **api:** update via SDK Studio ([e303b63](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e303b63380e01bae5ce93fe0b2e91301c2c6ad10))
* **api:** update via SDK Studio ([fbe7f36](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fbe7f367059d7a28ea72a1a413846d74bfcf6868))
* **api:** update via SDK Studio ([e656a7e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e656a7ed3f4b0c428ca830cdf87cb3081de8813b))
* **api:** update via SDK Studio ([c5b02c2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5b02c20d12b1b2a365249a95f823a23c43bf682))
* **api:** update via SDK Studio ([07b87d5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/07b87d57238cbcf3f2e2a2a6ecc3ba3db689d544))
* **api:** update via SDK Studio ([8fd0d9c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8fd0d9c5b97913640e06e0dcd8e7053cb56d167f))
* **client:** add support for endpoint-specific base URLs ([85a145c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/85a145c19e68caecbae79a6e4730029ad4278053))
* **client:** add withOptions helper ([e29ac9d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e29ac9d128a37ab18cdc8f91c257692893dd7bbd))
* **mcp:** add client infer to cloudflare oauth screen ([8a21151](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8a21151bdc31dc2c5001d2d27a9c7104ff5f5cc2))
* **mcp:** add code execution tool ([9a01977](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9a01977407c61a1286a93759a6578137af8d4e66))
* **mcp:** add logging when environment variable is set ([d6ebe63](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d6ebe63ec2216b5fba11e88c5ae9f2ffe6f745b5))
* **mcp:** add option to infer mcp client ([07ef055](https://github.com/gumnut-ai/photos-sdk-typescript/commit/07ef05575d708af789ae3fd408ee8d41df9f9155))
* **mcp:** add unix socket option for remote MCP ([871ca00](https://github.com/gumnut-ai/photos-sdk-typescript/commit/871ca0082b640a23c77e25c050183df83bad9b8b))
* **mcp:** allow setting logging level ([d436895](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d436895a7470b1348d9e864947034bd9d1ac2eb3))
* **mcp:** change remote server query option parsing logic ([a4848d1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a4848d1dd27b6fa264b5e42abb95f81b9b1e076b))
* **mcp:** expose client options in `streamableHTTPApp` ([1d06578](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1d06578ee0cf0f75c3c36d18e9608d979e66597c))
* **mcp:** fallback for void-typed methods ([36b91c7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/36b91c785189f7c94b05966a263746d96a39b48f))
* **mcp:** implement support for binary responses ([49cc39b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/49cc39b9d6ddbe603d6736287d73cc38707c8fa9))
* **mcp:** include http information in tools ([65b7e4b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/65b7e4b0f40db5e8b74ea42cd320887625b8f72a))
* **mcp:** parse query string as mcp client options in mcp server ([8d71c23](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8d71c23f262935773fc728d6e3f30bdff19cd6f6))
* **mcp:** remote server with passthru auth ([c019ed0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c019ed0910a1c49139c4bbaeb05c885d92d9b753))
* **mcp:** set X-Stainless-MCP header ([8b2c369](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b2c369bc13951688c177702db537b739316abc4))
* **mcp:** support dynamically discovering and invoking tools for APIs with many endpoints ([fd1c194](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fd1c194f5757907b324a176c5f2138e7405fa402))
* **mcp:** support filtering tool results by a jq expression ([cbb0a71](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cbb0a71b01f98cec0c1f8aa1c536a83728f81a8b))
* more gracefully handle $refs and work around schema limitations ([2650708](https://github.com/gumnut-ai/photos-sdk-typescript/commit/26507086ebaefe60d7945351bf6699bd1aa76217))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([fc9d79e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fc9d79eb680df8d26dd1740e797128f531e3daa7))
* **ci:** set permissions for DXT publish action ([d9d8a5f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d9d8a5fc81c859e1264bdba7073ae3f6f686973e))
* **client:** always overwrite when merging headers ([ada2da9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ada2da9272572062eb52ac59029102e0af8b58dd))
* **client:** explicitly copy fetch in withOptions ([8f251a4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8f251a451d4215308a3da3741cdfd516151d9477))
* **client:** get fetchOptions type more reliably ([8b3984d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b3984d156b4ea267d65daa8eece89c1045d6664))
* coerce nullable values to undefined ([93b7948](https://github.com/gumnut-ai/photos-sdk-typescript/commit/93b79484fa13370b1b30fdf1afba1a49b518a276))
* compat with more runtimes ([bfbff9f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bfbff9f41047e236acb272c49b76d85b1fedcc4c))
* **mcp:** avoid sending `jq_filter` to base API ([c5cc62b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5cc62b288b42c650707b5f41cdbc118c02b2e8b))
* **mcp:** define `.well-known/oauth-protected-resource` ([8b4624e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b4624ec12a3ddbfc4feccb8d70184c5cef1f782))
* **mcp:** explicitly include zod and zod-to-json-schema in package.json ([cdf2d93](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cdf2d93a112e81e7b8660b742c556722ccdbb155))
* **mcp:** fix bug in header handling ([c8ca86e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c8ca86e7827f4c2ca15ab2bdd1dc95e8db9a8fe0))
* **mcp:** fix cursor schema transformation issue with recursive references ([85fc1e4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/85fc1e490987f12a3995778ceafe1fe6fe464696))
* **mcp:** fix query options parsing ([29fe323](https://github.com/gumnut-ai/photos-sdk-typescript/commit/29fe32305f8d366ee0a11bc75cccbf3b05d707a6))
* **mcp:** fix tool description of jq_filter ([205aed6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/205aed6fb9ca54be6b853aa01b89fda2b6b28c6b))
* **mcp:** fix uploading dxt release assets ([0b0dabf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0b0dabf90616766a6d3acb5c53f0630d4b3fbe2b))
* **mcp:** generate additionalProperties=true for map schemas to avoid validation issues ([54dcb6d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/54dcb6db5f864d3cc55915df2e732ed3064cbf7a))
* **mcp:** include description in dynamic tool search ([7e810e4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7e810e44ba284d1c0f806ef7201e5d6f0832a119))
* **mcp:** include required section for top-level properties and support naming transformations ([107e6d7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/107e6d7844b88a00f8cc67a581b7a46f8acf2dba))
* **mcp:** relax input type for asTextContextResult ([aa52f8a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/aa52f8aa3f5d05db43dfd5a3c3892588f64aa336))
* **mcp:** remove ajv dependency so MCP servers are more compatible with Cloudflare Workers ([e59e837](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e59e8374e2c4d5c8d98d644c58a8e446af6c1673))
* **mcp:** reverse validJson capability option and limit scope ([52eeb44](https://github.com/gumnut-ai/photos-sdk-typescript/commit/52eeb44d4c0b9942bf0502241dc7951e19c338f1))
* **mcp:** support jq filtering on cloudflare workers ([d328ebb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d328ebba8b756b694568fba4d457fd46707efeda))
* publish script — handle NPM errors correctly ([1ec0b95](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1ec0b955196bdcaf43e9f4713d5321ac45626329))


### Chores

* add docs to RequestOptions type ([c6cbf9a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c6cbf9a3a9961ca39d0197fcce1c3325f6724fc4))
* add package to package.json ([6be2864](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6be28642117f47cf708785d508988c16603907a7))
* adjust eslint.config.mjs ignore pattern ([2991d37](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2991d3719732f69f8290f706a5b366d496b0a57e))
* avoid type error in certain environments ([c3eb890](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c3eb8908f215986f8e9ec287dcabbd56fa1135b2))
* **build:** automatically build subpackages if present ([36b1a07](https://github.com/gumnut-ai/photos-sdk-typescript/commit/36b1a07b04b83a3f13edb5ab675bcfb3acb63ae7))
* ci build action ([7e7aa98](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7e7aa980fde3e2a9cecc60495cf11c26e7c2652f))
* **ci:** add timeout thresholds for CI jobs ([740cd5c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/740cd5c1f229268d8820b32aba993cd92f8ce7c5))
* **ci:** enable for pull requests ([b8d7e0e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b8d7e0ea48ca01cb8d120950336c9ce41c3af37a))
* **ci:** only run for pushes and fork pull requests ([3807c41](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3807c41886873618ceb84c1163ee3773b38b1a86))
* **ci:** only use depot for staging repos ([64a5b22](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64a5b227cc7447b890d7cf66f68449d9951e509a))
* **client:** drop support for EOL node versions ([a91fb8c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a91fb8c9bfccfb94e00ceead9b322f171d9e2518))
* **client:** improve path param validation ([6151038](https://github.com/gumnut-ai/photos-sdk-typescript/commit/615103865bce73376a6033e93342050799bf8b92))
* **client:** qualify global Blob ([fdabfe4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fdabfe45a0a0816dc2273136d27d3be85b3d9e3d))
* **client:** refactor imports ([8fb9020](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8fb90209b502c66f7624f453c74eb20adeca9a60))
* configure new SDK language ([94f4fae](https://github.com/gumnut-ai/photos-sdk-typescript/commit/94f4faeedf29a2b7a544a9a75bf36cd9fb2a0dfa))
* configure new SDK language ([a611fc4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a611fc435fbe8324ab89b54d464f23dc2f010174))
* configure new SDK language ([0a29520](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0a2952068afabc91d8b53c7ee79b140a8ba6eece))
* **deps:** bump eslint-plugin-prettier ([4605cdb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4605cdbf8ccfcd649a3079209f0ad0bcf00e0e6c))
* **deps:** update dependency @types/node to v20.17.58 ([62ea3d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/62ea3d8441e28f66bfdcb4549021434740b0eba0))
* **docs:** grammar improvements ([233d8e8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/233d8e8a836a9f35de2dd26eba6d1b874ec4e7e4))
* **docs:** use top-level-await in example snippets ([9389dde](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9389ddec5f55901456fa4e15cab0fc35f35de86b))
* go live ([f27f9b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f27f9b4a913083f5c654ea877c2cb7b079a271da))
* improve publish-npm script --latest tag logic ([d974375](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d974375ec11228bf02e068e9e4e5b25a935fd520))
* **internal:** add pure annotations, make base APIResource abstract ([7c9639e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7c9639eef5bff57fb85b117a589a43d4fc8022bb))
* **internal:** codegen related update ([055f515](https://github.com/gumnut-ai/photos-sdk-typescript/commit/055f5154a58e84801e9bbc2823984c825fb26237))
* **internal:** codegen related update ([727d6b0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/727d6b040c3aedc0f17d8ee913a24dc5ed140914))
* **internal:** codegen related update ([a17fc41](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a17fc411a5d00b34ccf003d76f5e2409e190327d))
* **internal:** codegen related update ([820bf7d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/820bf7dd3b4deaaed69f1a8f8e9431fec1dfe3fa))
* **internal:** codegen related update ([8da77fc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8da77fc957e895cbe234dc1cde47956ba876947f))
* **internal:** codegen related update ([39379b9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/39379b97bc0a534215310a884b055b653fbe1ee3))
* **internal:** codegen related update ([4ca82b9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4ca82b9f5ffbcbc67db36fccf371e76f5acdc027))
* **internal:** codegen related update ([dd348d2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dd348d290fc30e09080bb1512d279367816adc46))
* **internal:** codegen related update ([a6e589e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a6e589e1659d5f13cac6f18d3a60e06cb086d2ef))
* **internal:** codegen related update ([ccb6cdd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ccb6cdd8dfdcca366a967ef9aaff119a35cdb5bc))
* **internal:** fix readablestream types in node 20 ([9ea2c61](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9ea2c61cc7191f88f9411a5fc8a4ced2cf4be8a2))
* **internal:** formatting change ([7447f61](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7447f61844bff808dfcff18c8e079e1a859fca03))
* **internal:** make mcp-server publishing public by defaut ([859c9be](https://github.com/gumnut-ai/photos-sdk-typescript/commit/859c9be5ef20c47ed95814d9fece937ad3026917))
* **internal:** move publish config ([f5ba40d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f5ba40df1810dd300ae3541b0d3c5d20a6ccc8ce))
* **internal:** refactor array check ([ee14c9f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ee14c9f31487c5e6963efd003e18b2fc714d3cc6))
* **internal:** refactor utils ([6546597](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6546597932ab87b5305443a7b984aa782e29395e))
* **internal:** remove redundant imports config ([7c46476](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7c464761b1083a5d16d52e7d534f39e8e79f29c0))
* **internal:** share typescript helpers ([8ce6b89](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8ce6b890800426f80b21410aa0864ed4c1f10c76))
* **internal:** update comment in script ([c5c3e50](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5c3e50618e386f2405e8fd8d8064ccd5f93f8ab))
* **internal:** update global Error reference ([dbc3f3d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dbc3f3d26c16ef50b27523324d63a4d916d3e902))
* **internal:** update jest config ([d97102f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d97102ff3e95a5c20fb4ba5e90a385c2404b0531))
* **internal:** version bump ([04ee7af](https://github.com/gumnut-ai/photos-sdk-typescript/commit/04ee7afe44be726c9626d5bee6b1eafb04633b39))
* make some internal functions async ([1555f8c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1555f8c39b5acc0dac732e322d3bfc885b5917c1))
* **mcp:** add cors to oauth metadata route ([ddff4f2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ddff4f2a8bbd86fb66976fb4d409b0be3ef1b0fd))
* **mcp:** document remote server in README.md ([1cde93c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1cde93ca646bbce6d843da51559df4ed1ab080ae))
* **mcp:** formatting ([bcc5b4e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bcc5b4ed2d450264fde1247664e22d0b832e2277))
* **mcp:** minor cleanup of types and package.json ([7358a3b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7358a3b0cca4dd5e67f2d4dc1fea79d647ebb414))
* **mcp:** provides high-level initMcpServer function and exports known clients ([d11e171](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d11e171dcc4bbcc3177c5adabbf664269f9e54d2))
* **mcp:** refactor streamable http transport ([2dd8a4b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2dd8a4bd2477069d519a78de6b2e0d8d0b62ea57))
* **mcp:** remove duplicate assignment ([5050879](https://github.com/gumnut-ai/photos-sdk-typescript/commit/50508798a94729b0d7a0bd77bd21cab33c7c0078))
* **mcp:** rename dxt to mcpb ([11e20e4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/11e20e4e9339199e87cc6e865e638532008a4c84))
* **mcp:** rework imports in tools ([190acd1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/190acd160ab7b3f1d20b2100e9ec1aa93bddda0b))
* **mcp:** update package.json ([34d9f8c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34d9f8c58bec014b23f7e59b69e5ea3962f92f2c))
* **mcp:** update README ([e1671a2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e1671a22a123268366e72d4c39db5114815faf3b))
* **mcp:** update types ([2687e1e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2687e1e20b856b3ce0dd909c3f2792ec8973fbee))
* **mcp:** upload dxt as release asset ([43b1ce1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/43b1ce191a277620dc2bf3f2503aacdae6cf8297))
* **package:** remove engines ([a3bdc5a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a3bdc5a4b16783e5716b060e17eb888af6d4c5c7))
* **perf:** faster base64 decoding ([b48320c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b48320c0954c830233cd4030967d115ee5b0cfef))
* **readme:** update badges ([93fc2cb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/93fc2cb02ffe7220778abeb98ec3c2f43b53b948))
* **readme:** use better example snippet for undocumented params ([701b012](https://github.com/gumnut-ai/photos-sdk-typescript/commit/701b01244e31689bac30537d0b0ec92bad17eef2))
* **tests:** use node 22 for CI tests ([eafd5ea](https://github.com/gumnut-ai/photos-sdk-typescript/commit/eafd5eaa63e6156671ec8f107c857c3489bdbc52))
* **ts:** reorder package.json imports ([9427c12](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9427c12a590b4d96a07006f58a0d3a4c670a6276))
* update @stainless-api/prism-cli to v5.15.0 ([232a29f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/232a29ff89850481a73f09915a95e67a7654f96a))
* update CI script ([15d56df](https://github.com/gumnut-ai/photos-sdk-typescript/commit/15d56df58de194f24571834aada6ff08929d9dc7))
* update SDK settings ([b9fa8a0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b9fa8a009de89e170bc4107cf228cb3c6a61b1c6))
* update SDK settings ([125e48a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/125e48afc660ef4826aaec30909ce61effbd62ec))
* update SDK settings ([8c7c3a9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8c7c3a924ce516865ff68d2fa77f5ae9af58e1f4))


### Documentation

* **mcp:** correct instructions for adding to claude web ([4903262](https://github.com/gumnut-ai/photos-sdk-typescript/commit/49032620a96a31e4616561f97d2e27d1d632834f))
* **pagination:** improve naming ([c2cec47](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c2cec47808a93ff4a9ed0dbbf889cfdbb20f872a))
* **readme:** fix typo ([7ef6cca](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7ef6ccada7b7ab469affb361640aaf0e96116393))


### Refactors

* **types:** replace Record with mapped types ([bf8b731](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bf8b7318e6d9563cbddec1271202cc208702a82e))

## 0.18.4 (2025-09-17)

Full Changelog: v0.18.3...v0.18.4

### Bug Fixes

* **ci:** set permissions for DXT publish action ([461cc27](https://github.com/gumnut-ai/photos-sdk-typescript/commit/461cc27e42d1d540dd4650793dbfe825d2525193))

## 0.18.3 (2025-09-12)

Full Changelog: [v0.18.2...v0.18.3](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.18.2...v0.18.3)

### Bug Fixes

* **mcp:** fix uploading dxt release assets ([8d5ca5e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8d5ca5ed75c190ce00c9a3ccfbeac571fd25969e))


### Chores

* **mcp:** upload dxt as release asset ([9262f12](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9262f12cd9a5c32f6accc156cacd70d203ac749e))

## 0.18.2 (2025-09-09)

Full Changelog: [v0.18.1...v0.18.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.18.1...v0.18.2)

### Bug Fixes

* coerce nullable values to undefined ([ad7326a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ad7326a5ab30b216223f58cd229fd431a616742e))

## 0.18.1 (2025-09-06)

Full Changelog: [v0.18.0...v0.18.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.18.0...v0.18.1)

### Bug Fixes

* **mcp:** fix query options parsing ([ac55a8a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ac55a8a128dd7c92cc8f0b38f6d3aebe1fba1af9))


### Chores

* ci build action ([3360d81](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3360d81fcad88c15013cea20a224f6acaee52f2d))
* **internal:** codegen related update ([f63e995](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f63e995c065cede05ea11ec296d7424b7d2a730e))

## 0.18.0 (2025-09-03)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([100a722](https://github.com/gumnut-ai/photos-sdk-typescript/commit/100a722d4dcafa0eee818191e8b77a1e841f4ac8))
* **mcp:** add client infer to cloudflare oauth screen ([b474c51](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b474c51484566e45c3842401fb87f5a6003b6415))
* **mcp:** add option to infer mcp client ([3a2d3b7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3a2d3b737f8f44e953bf86c20da6a75c527c8128))
* **mcp:** allow setting logging level ([f283750](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f283750581b60156c1caac09b007d2e8050ea51d))
* **mcp:** change remote server query option parsing logic ([a4df22c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a4df22c9f53a71923a0e95efe25a893a4e655bbf))
* **mcp:** expose client options in `streamableHTTPApp` ([5ffa993](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5ffa99328f34b8d240d7039ddc3a8872ab3f50fb))


### Chores

* add package to package.json ([082877f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/082877f0bc8b5fdef203efa0d325c233f09c9c8f))
* **client:** qualify global Blob ([8ea3f76](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8ea3f76ef2edcd78a99991c7b14a4d134da4abbd))
* configure new SDK language ([8155c00](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8155c00e0c488148bcd282d90e50a4f9322bd92b))
* **internal:** codegen related update ([909681a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/909681ac11d785805cea43db796c15e57b3cbaf7))
* **internal:** codegen related update ([05b25d7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/05b25d7dbd4073cb9b861a59129c36c9e5e36a49))
* **internal:** make mcp-server publishing public by defaut ([b458195](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b458195423a8dd35182f68628dd788a250750e49))
* **internal:** update global Error reference ([42cc6a1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/42cc6a10a7aecf137ae9583cfbf25dad7c7bced8))
* **mcp:** update package.json ([e4d06eb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e4d06eb37a0eb7c4a01434a3fa9c0305b71e636d))
* **mcp:** update types ([5041a63](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5041a6372c90c2d19b3e3a52accf19db452f1c2e))
* update CI script ([a69ea4d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a69ea4d4f64e614345fc682931b0f96c6a907092))

## 0.17.0 (2025-08-20)

Full Changelog: [v0.16.3...v0.17.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.16.3...v0.17.0)

### Features

* **api:** api update ([2446175](https://github.com/gumnut-ai/photos-sdk-typescript/commit/244617583efdbe133596fc13f71241274ab62e78))
* **mcp:** add code execution tool ([9c3755a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9c3755aac7258f5c0069e70945b889218126001e))
* **mcp:** parse query string as mcp client options in mcp server ([a163d0a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a163d0a45eacf1290dddc1c24ccfbca63a001568))


### Chores

* **internal:** refactor array check ([7869489](https://github.com/gumnut-ai/photos-sdk-typescript/commit/78694892c9df5430aa70b196a757940fdf725d77))
* **mcp:** add cors to oauth metadata route ([cac5eaf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cac5eafec1eba6852ea0acdd9baf5acec363fb20))

## 0.16.3 (2025-08-16)

Full Changelog: [v0.16.2...v0.16.3](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.16.2...v0.16.3)

### Chores

* **deps:** update dependency @types/node to v20.17.58 ([62ea3d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/62ea3d8441e28f66bfdcb4549021434740b0eba0))
* **internal:** formatting change ([7447f61](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7447f61844bff808dfcff18c8e079e1a859fca03))
* **mcp:** document remote server in README.md ([1cde93c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1cde93ca646bbce6d843da51559df4ed1ab080ae))
* **mcp:** update README ([e1671a2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e1671a22a123268366e72d4c39db5114815faf3b))

## 0.16.2 (2025-08-15)

Full Changelog: [v0.16.1...v0.16.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.16.1...v0.16.2)

### Bug Fixes

* **mcp:** generate additionalProperties=true for map schemas to avoid validation issues ([0163356](https://github.com/gumnut-ai/photos-sdk-typescript/commit/01633564e4f00684d5c8f532c8221dc1d6fc1947))


### Chores

* **mcp:** minor cleanup of types and package.json ([552a538](https://github.com/gumnut-ai/photos-sdk-typescript/commit/552a538bbd09f6860907ae8eb87b905157083c38))

## 0.16.1 (2025-08-12)

Full Changelog: [v0.16.0...v0.16.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.16.0...v0.16.1)

### Features

* **mcp:** add unix socket option for remote MCP ([871ca00](https://github.com/gumnut-ai/photos-sdk-typescript/commit/871ca0082b640a23c77e25c050183df83bad9b8b))


### Chores

* **internal:** codegen related update ([820bf7d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/820bf7dd3b4deaaed69f1a8f8e9431fec1dfe3fa))
* **internal:** move publish config ([f5ba40d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f5ba40df1810dd300ae3541b0d3c5d20a6ccc8ce))
* **internal:** update comment in script ([c5c3e50](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5c3e50618e386f2405e8fd8d8064ccd5f93f8ab))
* **mcp:** refactor streamable http transport ([2dd8a4b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2dd8a4bd2477069d519a78de6b2e0d8d0b62ea57))
* update @stainless-api/prism-cli to v5.15.0 ([232a29f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/232a29ff89850481a73f09915a95e67a7654f96a))

## 0.16.0 (2025-08-06)

Full Changelog: [v0.15.1...v0.16.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.15.1...v0.16.0)

### Features

* **mcp:** add logging when environment variable is set ([6abb4ce](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6abb4ce3a738507cd5e58382a875558cbfeb69c6))
* **mcp:** remote server with passthru auth ([831c5ae](https://github.com/gumnut-ai/photos-sdk-typescript/commit/831c5ae3f6f1c0fcb88098f3e12de6701738b604))


### Bug Fixes

* **mcp:** fix bug in header handling ([d3e7f79](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d3e7f790205e827cfaba07f3a8c313332a727d47))

## 0.15.1 (2025-08-01)

Full Changelog: [v0.15.0...v0.15.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.15.0...v0.15.1)

### Bug Fixes

* **mcp:** avoid sending `jq_filter` to base API ([a8ad381](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a8ad381426a404027dc990cb0010c2d05f7d93ea))
* **mcp:** reverse validJson capability option and limit scope ([b45328b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b45328b0dfd366f941bfe7c97782b275cdf2962d))

## 0.15.0 (2025-07-31)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([5c81c72](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5c81c721fa7a2d522e03f3a3c0c6dcfeffc1e6c1))


### Bug Fixes

* **mcp:** fix tool description of jq_filter ([01bd2a7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/01bd2a741fdbdbea540cb7d98692b3fef1e6bc11))


### Chores

* **internal:** codegen related update ([89c7df8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/89c7df872728b2d8634c1b12e14ea61a97b1bb89))
* **internal:** remove redundant imports config ([93536ce](https://github.com/gumnut-ai/photos-sdk-typescript/commit/93536cee462015a695bc34f09bcb66f7c4c45da4))

## 0.14.0 (2025-07-22)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([4b3048b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4b3048bc4ec6b68a7141492025453b44d03507c5))

## 0.13.0 (2025-07-22)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.12.0...v0.13.0)

### Features

* **api:** add library create endpoint ([2fde884](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2fde88441f67ffb983783e5186962554a2835d49))
* **api:** api update ([203662c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/203662c47e25e4bba486319d61b9f12b9f849ce8))

## 0.12.0 (2025-07-22)

Full Changelog: [v0.11.1...v0.12.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.11.1...v0.12.0)

### Features

* **api:** add libraries endpoint ([f75375f](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f75375fac0ef7ae40aba67a15ff5ed06601de221))

## 0.11.1 (2025-07-18)

Full Changelog: [v0.11.0...v0.11.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.11.0...v0.11.1)

### Bug Fixes

* **mcp:** include required section for top-level properties and support naming transformations ([42a5ea1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/42a5ea1c169c476442ace40b02c683e964fd0e98))

## 0.11.0 (2025-07-17)

Full Changelog: [v0.10.1...v0.11.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.10.1...v0.11.0)

### Features

* **api:** api update ([6f00cad](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6f00cad6085c13daac55749d071f9941204601c7))


### Chores

* **mcp:** formatting ([e024560](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e02456009aa6ab8616615c639a3fc61a7d014714))
* **mcp:** rework imports in tools ([7617ac0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7617ac0244e4440dd0383d010668e4698491b913))
* **ts:** reorder package.json imports ([e7d05d0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e7d05d05ce8effb9dcee80860c6f21abe9c4b8e8))

## 0.10.1 (2025-07-16)

Full Changelog: [v0.10.0...v0.10.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.10.0...v0.10.1)

### Bug Fixes

* **mcp:** support jq filtering on cloudflare workers ([cfd2a7e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cfd2a7e9ca40988d868380be07f12d440435e571))


### Documentation

* **mcp:** correct instructions for adding to claude web ([e332eba](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e332ebaf72557f6c4b15ee8b5c48205113902005))

## 0.10.0 (2025-07-11)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.9.0...v0.10.0)

### Features

* **mcp:** support filtering tool results by a jq expression ([db414e7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/db414e7f324b917e278b0723e6fda85220eefe10))


### Bug Fixes

* **mcp:** relax input type for asTextContextResult ([47c9993](https://github.com/gumnut-ai/photos-sdk-typescript/commit/47c9993af7fd81633c234c6cb3b7d8e3c96d460d))


### Chores

* make some internal functions async ([5225f2e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5225f2e34175590c4d6fe37d104ef0d574ee092d))

## 0.9.0 (2025-07-03)

Full Changelog: [v0.8.2...v0.9.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.8.2...v0.9.0)

### Features

* **mcp:** fallback for void-typed methods ([e1b5db9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e1b5db9ef5dfe1fd7df9986849c6d533a1b73548))


### Bug Fixes

* **mcp:** define `.well-known/oauth-protected-resource` ([a05c2a1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a05c2a13b2e49fb12f314316a40cc228328597a2))


### Chores

* add docs to RequestOptions type ([8710745](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8710745f37d3d357eb718583ab66b81d031a7a4e))
* **ci:** only run for pushes and fork pull requests ([027ebbf](https://github.com/gumnut-ai/photos-sdk-typescript/commit/027ebbf5305f503e754cde2cbe644f32f236fcfd))
* **client:** improve path param validation ([afaaf52](https://github.com/gumnut-ai/photos-sdk-typescript/commit/afaaf5296de23e7c749fe00c2dfa090ddf33b041))

## 0.8.2 (2025-06-27)

Full Changelog: [v0.8.1...v0.8.2](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.8.1...v0.8.2)

### Bug Fixes

* **client:** get fetchOptions type more reliably ([17631af](https://github.com/gumnut-ai/photos-sdk-typescript/commit/17631affa00eac69584b15ec388925faff82f1c4))

## 0.8.1 (2025-06-27)

Full Changelog: [v0.8.0...v0.8.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.8.0...v0.8.1)

### Bug Fixes

* **ci:** release-doctor — report correct token name ([3751598](https://github.com/gumnut-ai/photos-sdk-typescript/commit/375159811d6d5ffd544252f673da09a53b673217))

## 0.8.0 (2025-06-25)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.7.0...v0.8.0)

### Features

* **api:** api update ([464b5dc](https://github.com/gumnut-ai/photos-sdk-typescript/commit/464b5dc8f274c3e9a23eff85c539c1d2ca7758d0))

## 0.7.0 (2025-06-24)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.6.0...v0.7.0)

### Features

* **api:** manual updates ([fc6193b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fc6193b2d44c367790ba2e3c2278c80ac0c2f1ed))

## 0.6.0 (2025-06-24)

Full Changelog: [v0.5.1...v0.6.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.5.1...v0.6.0)

### Features

* **api:** api update ([9c0bd2d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9c0bd2d574e0672926eb5b98b553b913f9083d15))

## 0.5.1 (2025-06-24)

Full Changelog: [v0.5.0...v0.5.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.5.0...v0.5.1)

### Refactors

* **types:** replace Record with mapped types ([bf8b731](https://github.com/gumnut-ai/photos-sdk-typescript/commit/bf8b7318e6d9563cbddec1271202cc208702a82e))

## 0.5.0 (2025-06-24)

Full Changelog: [v0.4.1...v0.5.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.4.1...v0.5.0)

### Features

* **api:** api update ([fdadc67](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fdadc6760426e4ef5f7fc3d5fa35070c23de59cf))
* **api:** api update ([121eabb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/121eabb4519d14af3524775977d41965f5f326cb))
* **client:** add support for endpoint-specific base URLs ([73db20a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/73db20aae0f8aa47fbadb371214ba6ce59f5f845))
* **mcp:** set X-Stainless-MCP header ([8b3cfe8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8b3cfe8d462f79f6338d40cd57336b8dd45743fd))


### Bug Fixes

* **client:** explicitly copy fetch in withOptions ([f7b43e7](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f7b43e75906a7ee9cc948318c97df8c05621de99))


### Chores

* **ci:** enable for pull requests ([c2b6439](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c2b6439093d603e7a356a70d4c3e6ca3b1dad198))
* **client:** refactor imports ([48e72d0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/48e72d0eae8f41530e1050797e787ebee2ab6084))
* **internal:** add pure annotations, make base APIResource abstract ([d664096](https://github.com/gumnut-ai/photos-sdk-typescript/commit/d664096621ea8cbb9063a7784c0ae5f89c63e91b))
* **readme:** update badges ([2148fa2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2148fa24705526d826f9c2bb824149c1e1fc41a2))
* **readme:** use better example snippet for undocumented params ([a2112da](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a2112da1f8c6a2fb6446fbc217ca4e729721bc88))

## 0.4.1 (2025-06-14)

Full Changelog: [v0.4.0...v0.4.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.4.0...v0.4.1)

### Bug Fixes

* publish script — handle NPM errors correctly ([6121207](https://github.com/gumnut-ai/photos-sdk-typescript/commit/612120736c6131e9baa4cc7faf8871a5804379bb))

## 0.4.0 (2025-06-12)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([4887978](https://github.com/gumnut-ai/photos-sdk-typescript/commit/4887978cd740a75f432d7d373cabe4fbcede101a))
* **mcp:** implement support for binary responses ([3f5d414](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3f5d4141452392a8c0a8fe3ba6db102e34e8e395))


### Chores

* avoid type error in certain environments ([ed815b2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ed815b298406030f30f85ae4513f51341116e356))
* **internal:** codegen related update ([b3212d8](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b3212d89759c6a17ff0e5786f41b21d26d139a70))
* **mcp:** provides high-level initMcpServer function and exports known clients ([dac6afb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dac6afb30ae25f6e6d417dbf48aaedac01bbbdc9))

## 0.3.0 (2025-06-04)

Full Changelog: [v0.2.1...v0.3.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.2.1...v0.3.0)

### Features

* **api:** api update ([2479889](https://github.com/gumnut-ai/photos-sdk-typescript/commit/247988901dfc4556fc04c02fc540e336d58a6bb4))


### Chores

* **internal:** version bump ([04ee7af](https://github.com/gumnut-ai/photos-sdk-typescript/commit/04ee7afe44be726c9626d5bee6b1eafb04633b39))

## 0.2.1 (2025-06-04)

Full Changelog: [v0.2.0...v0.2.1](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.2.0...v0.2.1)

### Chores

* **docs:** use top-level-await in example snippets ([9389dde](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9389ddec5f55901456fa4e15cab0fc35f35de86b))
* **internal:** fix readablestream types in node 20 ([9ea2c61](https://github.com/gumnut-ai/photos-sdk-typescript/commit/9ea2c61cc7191f88f9411a5fc8a4ced2cf4be8a2))

## 0.2.0 (2025-06-04)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0...v0.2.0)

### Features

* **api:** api update ([3991f4d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3991f4d23c7f69f176921b83796baa4250214a91))

## 0.1.0 (2025-06-03)

Full Changelog: [v0.1.0-alpha.25...v0.1.0](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.25...v0.1.0)

### Features

* **api:** api update ([c562db5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c562db57798379bcb84d8a4f379aa0d0c6013766))
* **api:** api update ([5506cf9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5506cf9bef9fd0ee278c0ee5e394873d6ca3f824))
* **api:** rename photos to gumnut ([db9d322](https://github.com/gumnut-ai/photos-sdk-typescript/commit/db9d3225a1cb8e8fc41d9857fc62540f578849c2))


### Chores

* update SDK settings ([2aa75a5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2aa75a580450b1c6a81f6c24299866d677d6da61))

## 0.1.0-alpha.25 (2025-06-03)

Full Changelog: [v0.1.0-alpha.24...v0.1.0-alpha.25](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.24...v0.1.0-alpha.25)

### Features

* **api:** update via SDK Studio ([00e2f06](https://github.com/gumnut-ai/photos-sdk-typescript/commit/00e2f068c395ba33a4fd3d80d81cc7d6a9c47063))


### Chores

* adjust eslint.config.mjs ignore pattern ([2991d37](https://github.com/gumnut-ai/photos-sdk-typescript/commit/2991d3719732f69f8290f706a5b366d496b0a57e))

## 0.1.0-alpha.24 (2025-06-02)

Full Changelog: [v0.1.0-alpha.23...v0.1.0-alpha.24](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.23...v0.1.0-alpha.24)

### Features

* **api:** update via SDK Studio ([ae307b3](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ae307b321c3ec7d28caf5c71bf2098c0716641a8))


### Chores

* **deps:** bump eslint-plugin-prettier ([493cdb4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/493cdb45f8244727e71e70d51fb69da2c8ff8bc3))
* **internal:** update jest config ([a147d3b](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a147d3bcdbbaa4699efab3ad29684eb5e1b70176))


### Documentation

* **pagination:** improve naming ([34d9439](https://github.com/gumnut-ai/photos-sdk-typescript/commit/34d94393a2713546a0fe52d3af0c8c96f39fa04a))

## 0.1.0-alpha.23 (2025-05-30)

Full Changelog: [v0.1.0-alpha.22...v0.1.0-alpha.23](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.22...v0.1.0-alpha.23)

### Features

* **mcp:** include http information in tools ([c8faca1](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c8faca18ac01d1aec0b6447a217444693ac54ce0))


### Bug Fixes

* compat with more runtimes ([787ac39](https://github.com/gumnut-ai/photos-sdk-typescript/commit/787ac39d5c0b642b5936e30015abd305ee36dd43))


### Chores

* improve publish-npm script --latest tag logic ([5cacac9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5cacac9df9a1ba202a45d64d04ec5033829f665a))
* **mcp:** remove duplicate assignment ([5dffd35](https://github.com/gumnut-ai/photos-sdk-typescript/commit/5dffd35e289e9fae5aa2875887e27bd3028d309e))

## 0.1.0-alpha.22 (2025-05-28)

Full Changelog: [v0.1.0-alpha.21...v0.1.0-alpha.22](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.21...v0.1.0-alpha.22)

### Bug Fixes

* **mcp:** include description in dynamic tool search ([8330da6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8330da60988a6c3b72a0fc63142a6e709fd35f6b))

## 0.1.0-alpha.21 (2025-05-24)

Full Changelog: [v0.1.0-alpha.20...v0.1.0-alpha.21](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.20...v0.1.0-alpha.21)

### Bug Fixes

* **mcp:** fix cursor schema transformation issue with recursive references ([fcdf936](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fcdf936f3881b151bc184387db218db0ee392ee7))


### Chores

* **internal:** codegen related update ([7ad348e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7ad348ead588a6ca3882ad704228a077e4d79b3d))

## 0.1.0-alpha.20 (2025-05-22)

Full Changelog: [v0.1.0-alpha.19...v0.1.0-alpha.20](https://github.com/gumnut-ai/photos-sdk-typescript/compare/v0.1.0-alpha.19...v0.1.0-alpha.20)

### Chores

* **docs:** grammar improvements ([1360cd6](https://github.com/gumnut-ai/photos-sdk-typescript/commit/1360cd6fcaf67779828f15f9eabacc04dd320b63))

## 0.1.0-alpha.19 (2025-05-20)

Full Changelog: v0.1.0-alpha.18...v0.1.0-alpha.19

### Features

* **api:** update via SDK Studio ([fcd5e93](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fcd5e9344e3e6fd8038310beb2fdea87f04f0c6a))
* **api:** update via SDK Studio ([200e8ec](https://github.com/gumnut-ai/photos-sdk-typescript/commit/200e8ec1cad685345dc6d96d6d947a9c047fba25))
* **api:** update via SDK Studio ([972a488](https://github.com/gumnut-ai/photos-sdk-typescript/commit/972a488cb3a570ae1c4ac0956915d64efd183488))
* **api:** update via SDK Studio ([3d2b8eb](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3d2b8ebd26a27108403397417ab09786be816c82))
* **api:** update via SDK Studio ([35dd583](https://github.com/gumnut-ai/photos-sdk-typescript/commit/35dd583961eb32919578051b3b8362d8466ab403))
* **api:** update via SDK Studio ([322bace](https://github.com/gumnut-ai/photos-sdk-typescript/commit/322bace2457b27f13ddb9860c4d06d5d8f6932c0))
* **api:** update via SDK Studio ([e687dd0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e687dd0dcae140441192d453d2f0b74a6cfee5b0))
* **api:** update via SDK Studio ([dbd31c5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dbd31c577d0b906efbd05299c7ccd84ac9d89695))
* **api:** update via SDK Studio ([3fe8a4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/3fe8a4a5016355e2a476f54a80a9c751492fe68e))
* **api:** update via SDK Studio ([a2d1be9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a2d1be9a8fc81d4482836ad5bde9da68da527c8e))
* **api:** update via SDK Studio ([b00ae4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b00ae4a7832bbb16e6c5bbdee59ae3b76598e928))
* **api:** update via SDK Studio ([84d7c48](https://github.com/gumnut-ai/photos-sdk-typescript/commit/84d7c48dca590455441d441778c8ddb7e95f5eea))
* **api:** update via SDK Studio ([289e390](https://github.com/gumnut-ai/photos-sdk-typescript/commit/289e3903c154e709ebb407d3a1383b9daa1aca62))
* **api:** update via SDK Studio ([e303b63](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e303b63380e01bae5ce93fe0b2e91301c2c6ad10))
* **api:** update via SDK Studio ([fbe7f36](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fbe7f367059d7a28ea72a1a413846d74bfcf6868))
* **api:** update via SDK Studio ([e656a7e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e656a7ed3f4b0c428ca830cdf87cb3081de8813b))
* **api:** update via SDK Studio ([c5b02c2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5b02c20d12b1b2a365249a95f823a23c43bf682))
* **api:** update via SDK Studio ([07b87d5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/07b87d57238cbcf3f2e2a2a6ecc3ba3db689d544))
* **api:** update via SDK Studio ([8fd0d9c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8fd0d9c5b97913640e06e0dcd8e7053cb56d167f))
* **client:** add withOptions helper ([e29ac9d](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e29ac9d128a37ab18cdc8f91c257692893dd7bbd))
* **mcp:** support dynamically discovering and invoking tools for APIs with many endpoints ([fd1c194](https://github.com/gumnut-ai/photos-sdk-typescript/commit/fd1c194f5757907b324a176c5f2138e7405fa402))
* more gracefully handle $refs and work around schema limitations ([2650708](https://github.com/gumnut-ai/photos-sdk-typescript/commit/26507086ebaefe60d7945351bf6699bd1aa76217))


### Bug Fixes

* **client:** always overwrite when merging headers ([ada2da9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ada2da9272572062eb52ac59029102e0af8b58dd))
* **mcp:** explicitly include zod and zod-to-json-schema in package.json ([cdf2d93](https://github.com/gumnut-ai/photos-sdk-typescript/commit/cdf2d93a112e81e7b8660b742c556722ccdbb155))
* **mcp:** remove ajv dependency so MCP servers are more compatible with Cloudflare Workers ([e59e837](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e59e8374e2c4d5c8d98d644c58a8e446af6c1673))


### Chores

* **build:** automatically build subpackages if present ([36b1a07](https://github.com/gumnut-ai/photos-sdk-typescript/commit/36b1a07b04b83a3f13edb5ab675bcfb3acb63ae7))
* **ci:** add timeout thresholds for CI jobs ([740cd5c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/740cd5c1f229268d8820b32aba993cd92f8ce7c5))
* **ci:** only use depot for staging repos ([64a5b22](https://github.com/gumnut-ai/photos-sdk-typescript/commit/64a5b227cc7447b890d7cf66f68449d9951e509a))
* **client:** drop support for EOL node versions ([a91fb8c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a91fb8c9bfccfb94e00ceead9b322f171d9e2518))
* configure new SDK language ([a611fc4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a611fc435fbe8324ab89b54d464f23dc2f010174))
* configure new SDK language ([0a29520](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0a2952068afabc91d8b53c7ee79b140a8ba6eece))
* go live ([f27f9b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f27f9b4a913083f5c654ea877c2cb7b079a271da))
* **internal:** codegen related update ([dd348d2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/dd348d290fc30e09080bb1512d279367816adc46))
* **internal:** codegen related update ([a6e589e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a6e589e1659d5f13cac6f18d3a60e06cb086d2ef))
* **internal:** codegen related update ([ccb6cdd](https://github.com/gumnut-ai/photos-sdk-typescript/commit/ccb6cdd8dfdcca366a967ef9aaff119a35cdb5bc))
* **internal:** refactor utils ([6546597](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6546597932ab87b5305443a7b984aa782e29395e))
* **internal:** share typescript helpers ([8ce6b89](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8ce6b890800426f80b21410aa0864ed4c1f10c76))
* **package:** remove engines ([a3bdc5a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a3bdc5a4b16783e5716b060e17eb888af6d4c5c7))
* **perf:** faster base64 decoding ([b48320c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b48320c0954c830233cd4030967d115ee5b0cfef))
* **tests:** use node 22 for CI tests ([eafd5ea](https://github.com/gumnut-ai/photos-sdk-typescript/commit/eafd5eaa63e6156671ec8f107c857c3489bdbc52))
* update SDK settings ([125e48a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/125e48afc660ef4826aaec30909ce61effbd62ec))
* update SDK settings ([8c7c3a9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8c7c3a924ce516865ff68d2fa77f5ae9af58e1f4))


### Documentation

* **readme:** fix typo ([7ef6cca](https://github.com/gumnut-ai/photos-sdk-typescript/commit/7ef6ccada7b7ab469affb361640aaf0e96116393))

## 0.1.0-alpha.18 (2025-05-20)

Full Changelog: v0.1.0-alpha.17...v0.1.0-alpha.18

### Features

* **api:** update via SDK Studio (844dcd9)

## 0.1.0-alpha.17 (2025-05-14)

Full Changelog: v0.1.0-alpha.16...v0.1.0-alpha.17

### Features

* **api:** update via SDK Studio ([200e8ec](https://github.com/gumnut-ai/photos-sdk-typescript/commit/200e8ec1cad685345dc6d96d6d947a9c047fba25))

## 0.1.0-alpha.16 (2025-05-13)

Full Changelog: v0.1.0-alpha.15...v0.1.0-alpha.16

### Features

* **api:** update via SDK Studio ([972a488](https://github.com/gumnut-ai/photos-sdk-typescript/commit/972a488cb3a570ae1c4ac0956915d64efd183488))

## 0.1.0-alpha.15 (2025-05-13)

Full Changelog: v0.1.0-alpha.14...v0.1.0-alpha.15

### Features

* **api:** update via SDK Studio (5fdf6aa)
* **api:** update via SDK Studio (586a33b)

## 0.1.0-alpha.14 (2025-05-13)

Full Changelog: v0.1.0-alpha.13...v0.1.0-alpha.14

### Bug Fixes

* **mcp:** explicitly include zod and zod-to-json-schema in package.json (3456deb)


### Chores

* **internal:** codegen related update (d2a158e)
* **package:** remove engines (60c1eba)
* **tests:** use node 22 for CI tests (57a3fb4)

## 0.1.0-alpha.13 (2025-05-12)

Full Changelog: v0.1.0-alpha.12...v0.1.0-alpha.13

### Features

* **api:** update via SDK Studio ([322bace](https://github.com/gumnut-ai/photos-sdk-typescript/commit/322bace2457b27f13ddb9860c4d06d5d8f6932c0))

## 0.1.0-alpha.12 (2025-05-10)

Full Changelog: v0.1.0-alpha.11...v0.1.0-alpha.12

### Features

* **client:** add withOptions helper (b49543b)
* **mcp:** support dynamically discovering and invoking tools for APIs with many endpoints (7ca4fe4)


### Bug Fixes

* **client:** always overwrite when merging headers (c545c45)


### Chores

* **build:** automatically build subpackages if present (e54d3f1)
* **client:** drop support for EOL node versions (bf92f96)

## 0.1.0-alpha.11 (2025-05-06)

Full Changelog: v0.1.0-alpha.10...v0.1.0-alpha.11

### Bug Fixes

* **mcp:** remove ajv dependency so MCP servers are more compatible with Cloudflare Workers (5b3a812)


### Chores

* **internal:** codegen related update (5bfa88c)
* **internal:** share typescript helpers (11e07d5)

## 0.1.0-alpha.10 (2025-05-01)

Full Changelog: v0.1.0-alpha.9...v0.1.0-alpha.10

### Features

* **api:** update via SDK Studio ([e687dd0](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e687dd0dcae140441192d453d2f0b74a6cfee5b0))

## 0.1.0-alpha.9 (2025-05-01)

Full Changelog: v0.1.0-alpha.8...v0.1.0-alpha.9

### Features

* **api:** update via SDK Studio (3ff60ce)
* **api:** update via SDK Studio (f2fee79)
* more gracefully handle $refs and work around schema limitations (b6316ee)


### Documentation

* **readme:** fix typo (c5d7da7)

## 0.1.0-alpha.8 (2025-04-29)

Full Changelog: v0.1.0-alpha.7...v0.1.0-alpha.8

### Chores

* configure new SDK language ([a611fc4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a611fc435fbe8324ab89b54d464f23dc2f010174))

## 0.1.0-alpha.7 (2025-04-29)

Full Changelog: v0.1.0-alpha.6...v0.1.0-alpha.7

### Features

* **api:** update via SDK Studio ([a2d1be9](https://github.com/gumnut-ai/photos-sdk-typescript/commit/a2d1be9a8fc81d4482836ad5bde9da68da527c8e))
* **api:** update via SDK Studio ([b00ae4a](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b00ae4a7832bbb16e6c5bbdee59ae3b76598e928))


### Chores

* **internal:** refactor utils ([6546597](https://github.com/gumnut-ai/photos-sdk-typescript/commit/6546597932ab87b5305443a7b984aa782e29395e))

## 0.1.0-alpha.6 (2025-04-25)

Full Changelog: v0.1.0-alpha.5...v0.1.0-alpha.6

### Features

* **api:** update via SDK Studio ([84d7c48](https://github.com/gumnut-ai/photos-sdk-typescript/commit/84d7c48dca590455441d441778c8ddb7e95f5eea))
* **api:** update via SDK Studio ([289e390](https://github.com/gumnut-ai/photos-sdk-typescript/commit/289e3903c154e709ebb407d3a1383b9daa1aca62))

## 0.1.0-alpha.5 (2025-04-25)

Full Changelog: v0.1.0-alpha.4...v0.1.0-alpha.5

### Features

* **api:** update via SDK Studio (7c219c7)


### Chores

* **ci:** only use depot for staging repos (b570ee3)
* **internal:** codegen related update (26d0fe9)

## 0.1.0-alpha.4 (2025-04-23)

Full Changelog: v0.1.0-alpha.3...v0.1.0-alpha.4

### Features

* **api:** update via SDK Studio (ea0cbde)


### Chores

* **ci:** add timeout thresholds for CI jobs (ac3a840)

## 0.1.0-alpha.3 (2025-04-22)

Full Changelog: v0.1.0-alpha.2...v0.1.0-alpha.3

### Features

* **api:** update via SDK Studio ([e656a7e](https://github.com/gumnut-ai/photos-sdk-typescript/commit/e656a7ed3f4b0c428ca830cdf87cb3081de8813b))


### Chores

* **perf:** faster base64 decoding ([b48320c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/b48320c0954c830233cd4030967d115ee5b0cfef))

## 0.1.0-alpha.2 (2025-04-22)

Full Changelog: v0.1.0-alpha.1...v0.1.0-alpha.2

### Features

* **api:** update via SDK Studio ([c5b02c2](https://github.com/gumnut-ai/photos-sdk-typescript/commit/c5b02c20d12b1b2a365249a95f823a23c43bf682))

## 0.1.0-alpha.1 (2025-04-21)

Full Changelog: v0.0.1-alpha.0...v0.1.0-alpha.1

### Features

* **api:** update via SDK Studio ([07b87d5](https://github.com/gumnut-ai/photos-sdk-typescript/commit/07b87d57238cbcf3f2e2a2a6ecc3ba3db689d544))
* **api:** update via SDK Studio ([8fd0d9c](https://github.com/gumnut-ai/photos-sdk-typescript/commit/8fd0d9c5b97913640e06e0dcd8e7053cb56d167f))


### Chores

* configure new SDK language ([0a29520](https://github.com/gumnut-ai/photos-sdk-typescript/commit/0a2952068afabc91d8b53c7ee79b140a8ba6eece))
* go live ([f27f9b4](https://github.com/gumnut-ai/photos-sdk-typescript/commit/f27f9b4a913083f5c654ea877c2cb7b079a271da))

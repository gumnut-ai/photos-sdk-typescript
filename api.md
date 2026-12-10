# Shared

Types:

- <code><a href="./src/resources/shared.ts">AssetVariant</a></code>
- <code><a href="./src/resources/shared.ts">DeletionResponse</a></code>
- <code><a href="./src/resources/shared.ts">UserSummary</a></code>

# Feedback

Types:

- <code><a href="./src/resources/feedback.ts">FeedbackResult</a></code>

Methods:

- <code title="post /api/feedback">client.feedback.<a href="./src/resources/feedback.ts">submit</a>({ ...params }) -> FeedbackResult</code>

# APIKeys

Types:

- <code><a href="./src/resources/api-keys.ts">APIKeyResponse</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyCreateResponse</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyListResponse</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyDeleteResponse</a></code>

Methods:

- <code title="post /api/api-keys/">client.apiKeys.<a href="./src/resources/api-keys.ts">create</a>({ ...params }) -> APIKeyCreateResponse</code>
- <code title="patch /api/api-keys/{key_id}">client.apiKeys.<a href="./src/resources/api-keys.ts">update</a>(keyID, { ...params }) -> APIKeyResponse</code>
- <code title="get /api/api-keys/">client.apiKeys.<a href="./src/resources/api-keys.ts">list</a>() -> APIKeyListResponse</code>
- <code title="delete /api/api-keys/{key_id}">client.apiKeys.<a href="./src/resources/api-keys.ts">delete</a>(keyID) -> DeletionResponse</code>

# Assets

Types:

- <code><a href="./src/resources/assets/assets.ts">AssetCountResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetExistenceResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetLiteResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">FileDataResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">MetadataResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetBulkUpdateAssetsResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetClusterByGeoResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetMoveResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetDeleteResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetDeleteListResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetTrashResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetRestoreResponse</a></code>
- <code><a href="./src/resources/assets/assets.ts">AssetEmptyTrashResponse</a></code>

Methods:

- <code title="post /api/assets">client.assets.<a href="./src/resources/assets/assets.ts">create</a>({ ...params }) -> AssetResponse</code>
- <code title="get /api/assets/{asset_id}">client.assets.<a href="./src/resources/assets/assets.ts">retrieve</a>(assetID, { ...params }) -> AssetResponse</code>
- <code title="get /api/assets">client.assets.<a href="./src/resources/assets/assets.ts">list</a>({ ...params }) -> AssetResponsesCursorPage</code>
- <code title="delete /api/assets/{asset_id}">client.assets.<a href="./src/resources/assets/assets.ts">delete</a>(assetID) -> DeletionResponse</code>
- <code title="post /api/assets/bulk-update">client.assets.<a href="./src/resources/assets/assets.ts">bulkUpdateAssets</a>({ ...params }) -> AssetBulkUpdateAssetsResponse</code>
- <code title="post /api/assets/exist">client.assets.<a href="./src/resources/assets/assets.ts">checkExistence</a>({ ...params }) -> AssetExistenceResponse</code>
- <code title="get /api/assets/geo-clusters">client.assets.<a href="./src/resources/assets/assets.ts">clusterByGeo</a>({ ...params }) -> AssetClusterByGeoResponse</code>
- <code title="get /api/assets/counts">client.assets.<a href="./src/resources/assets/assets.ts">counts</a>({ ...params }) -> AssetCountResponse</code>
- <code title="delete /api/assets">client.assets.<a href="./src/resources/assets/assets.ts">deleteList</a>({ ...params }) -> DeletionResponse</code>
- <code title="post /api/assets/empty-trash">client.assets.<a href="./src/resources/assets/assets.ts">emptyTrash</a>({ ...params }) -> DeletionResponse</code>
- <code title="post /api/assets/move">client.assets.<a href="./src/resources/assets/assets.ts">move</a>({ ...params }) -> AssetMoveResponse</code>
- <code title="post /api/assets/restore">client.assets.<a href="./src/resources/assets/assets.ts">restore</a>({ ...params }) -> DeletionResponse</code>
- <code title="post /api/assets/trash">client.assets.<a href="./src/resources/assets/assets.ts">trash</a>({ ...params }) -> DeletionResponse</code>
- <code title="patch /api/assets/{asset_id}">client.assets.<a href="./src/resources/assets/assets.ts">updateAsset</a>(assetID, { ...params }) -> AssetResponse</code>

## Versions

Types:

- <code><a href="./src/resources/assets/versions.ts">AssetVersionResponse</a></code>
- <code><a href="./src/resources/assets/versions.ts">VersionListResponse</a></code>

Methods:

- <code title="get /api/assets/{asset_id}/versions">client.assets.versions.<a href="./src/resources/assets/versions.ts">list</a>(assetID, { ...params }) -> VersionListResponse</code>
- <code title="delete /api/assets/{asset_id}/versions/{version_id}">client.assets.versions.<a href="./src/resources/assets/versions.ts">delete</a>(versionID, { ...params }) -> AssetResponse</code>
- <code title="post /api/assets/{asset_id}/versions">client.assets.versions.<a href="./src/resources/assets/versions.ts">append</a>(assetID, { ...params }) -> AssetVersionResponse</code>
- <code title="post /api/assets/{asset_id}/versions/{version_id}/replace">client.assets.versions.<a href="./src/resources/assets/versions.ts">replace</a>(versionID, { ...params }) -> AssetVersionResponse</code>
- <code title="post /api/assets/{asset_id}/versions/{version_id}/revert">client.assets.versions.<a href="./src/resources/assets/versions.ts">revert</a>(versionID, { ...params }) -> AssetResponse</code>

# Albums

Types:

- <code><a href="./src/resources/albums/albums.ts">AlbumResponse</a></code>
- <code><a href="./src/resources/albums/albums.ts">AlbumDeleteResponse</a></code>
- <code><a href="./src/resources/albums/albums.ts">AlbumTrashResponse</a></code>

Methods:

- <code title="post /api/albums">client.albums.<a href="./src/resources/albums/albums.ts">create</a>({ ...params }) -> AlbumResponse</code>
- <code title="get /api/albums/{album_id}">client.albums.<a href="./src/resources/albums/albums.ts">retrieve</a>(albumID) -> AlbumResponse</code>
- <code title="patch /api/albums/{album_id}">client.albums.<a href="./src/resources/albums/albums.ts">update</a>(albumID, { ...params }) -> AlbumResponse</code>
- <code title="get /api/albums">client.albums.<a href="./src/resources/albums/albums.ts">list</a>({ ...params }) -> AlbumResponsesCursorPage</code>
- <code title="delete /api/albums/{album_id}">client.albums.<a href="./src/resources/albums/albums.ts">delete</a>(albumID) -> DeletionResponse</code>
- <code title="post /api/albums/{album_id}/restore">client.albums.<a href="./src/resources/albums/albums.ts">restore</a>(albumID) -> AlbumResponse</code>
- <code title="post /api/albums/{album_id}/trash">client.albums.<a href="./src/resources/albums/albums.ts">trash</a>(albumID) -> DeletionResponse</code>

## AssetsAssociations

Types:

- <code><a href="./src/resources/albums/assets-associations.ts">AlbumAssetAssociation</a></code>
- <code><a href="./src/resources/albums/assets-associations.ts">AssetsAssociationAddResponse</a></code>
- <code><a href="./src/resources/albums/assets-associations.ts">AssetsAssociationRemoveResponse</a></code>

Methods:

- <code title="post /api/albums/{album_id}/assets">client.albums.assetsAssociations.<a href="./src/resources/albums/assets-associations.ts">add</a>(albumID, { ...params }) -> AssetsAssociationAddResponse</code>
- <code title="delete /api/albums/{album_id}/assets">client.albums.assetsAssociations.<a href="./src/resources/albums/assets-associations.ts">remove</a>(albumID, { ...params }) -> AssetsAssociationRemoveResponse</code>

## Link

Types:

- <code><a href="./src/resources/albums/link.ts">AlbumLinkJoinResponse</a></code>
- <code><a href="./src/resources/albums/link.ts">AlbumLinkPreviewResponse</a></code>
- <code><a href="./src/resources/albums/link.ts">AlbumLinkResponse</a></code>
- <code><a href="./src/resources/albums/link.ts">AlbumLinkSettings</a></code>

Methods:

- <code title="post /api/albums/{album_id}/link">client.albums.link.<a href="./src/resources/albums/link.ts">create</a>(albumID) -> AlbumLinkResponse</code>
- <code title="get /api/albums/{album_id}/link">client.albums.link.<a href="./src/resources/albums/link.ts">retrieve</a>(albumID) -> AlbumLinkResponse</code>
- <code title="patch /api/albums/{album_id}/link">client.albums.link.<a href="./src/resources/albums/link.ts">update</a>(albumID, { ...params }) -> AlbumLinkResponse</code>
- <code title="post /api/albums/{album_id}/link/join">client.albums.link.<a href="./src/resources/albums/link.ts">join</a>(albumID, { ...params }) -> AlbumLinkJoinResponse</code>
- <code title="post /api/albums/{album_id}/link/preview">client.albums.link.<a href="./src/resources/albums/link.ts">preview</a>(albumID, { ...params }) -> AlbumLinkPreviewResponse</code>
- <code title="post /api/albums/{album_id}/link/reset">client.albums.link.<a href="./src/resources/albums/link.ts">reset</a>(albumID) -> AlbumLinkResponse</code>

## Members

Types:

- <code><a href="./src/resources/albums/members.ts">AlbumMemberPage</a></code>
- <code><a href="./src/resources/albums/members.ts">AlbumMemberResponse</a></code>
- <code><a href="./src/resources/albums/members.ts">AlbumMembershipResponse</a></code>

Methods:

- <code title="patch /api/albums/{album_id}/members/{user_id}">client.albums.members.<a href="./src/resources/albums/members.ts">update</a>(userID, { ...params }) -> AlbumMembershipResponse</code>
- <code title="get /api/albums/{album_id}/members">client.albums.members.<a href="./src/resources/albums/members.ts">list</a>(albumID, { ...params }) -> AlbumMemberResponsesCursorPage</code>
- <code title="post /api/albums/{album_id}/leave">client.albums.members.<a href="./src/resources/albums/members.ts">leave</a>(albumID) -> void</code>
- <code title="delete /api/albums/{album_id}/members/{user_id}">client.albums.members.<a href="./src/resources/albums/members.ts">remove</a>(userID, { ...params }) -> void</code>
- <code title="post /api/albums/{album_id}/stop-sharing">client.albums.members.<a href="./src/resources/albums/members.ts">stopSharing</a>(albumID) -> void</code>

# AlbumAssets

Types:

- <code><a href="./src/resources/album-assets.ts">AlbumAssetResponse</a></code>

Methods:

- <code title="get /api/album-assets">client.albumAssets.<a href="./src/resources/album-assets.ts">list</a>({ ...params }) -> AlbumAssetResponsesCursorPage</code>
- <code title="get /api/album-assets/{album_asset_id}">client.albumAssets.<a href="./src/resources/album-assets.ts">get</a>(albumAssetID) -> AlbumAssetResponse</code>

# Events

Types:

- <code><a href="./src/resources/events.ts">EventsResponse</a></code>

Methods:

- <code title="get /api/events">client.events.<a href="./src/resources/events.ts">list</a>({ ...params }) -> EventsResponseDataEventsPage</code>
- <code title="get /api/events">client.events.<a href="./src/resources/events.ts">get</a>({ ...params }) -> EventsResponse</code>

# Faces

Types:

- <code><a href="./src/resources/faces.ts">ClusterAssignmentResponse</a></code>
- <code><a href="./src/resources/faces.ts">FaceResponse</a></code>
- <code><a href="./src/resources/faces.ts">FaceDeleteResponse</a></code>

Methods:

- <code title="post /api/faces">client.faces.<a href="./src/resources/faces.ts">create</a>({ ...params }) -> FaceResponse</code>
- <code title="get /api/faces/{face_id}">client.faces.<a href="./src/resources/faces.ts">retrieve</a>(faceID, { ...params }) -> FaceResponse</code>
- <code title="patch /api/faces/{face_id}">client.faces.<a href="./src/resources/faces.ts">update</a>(faceID, { ...params }) -> FaceResponse</code>
- <code title="get /api/faces">client.faces.<a href="./src/resources/faces.ts">list</a>({ ...params }) -> FaceResponsesCursorPage</code>
- <code title="delete /api/faces/{face_id}">client.faces.<a href="./src/resources/faces.ts">delete</a>(faceID, { ...params }) -> DeletionResponse</code>

# Bodies

Types:

- <code><a href="./src/resources/bodies.ts">BodyResponse</a></code>
- <code><a href="./src/resources/bodies.ts">BodyDeleteResponse</a></code>

Methods:

- <code title="get /api/bodies/{body_id}">client.bodies.<a href="./src/resources/bodies.ts">retrieve</a>(bodyID, { ...params }) -> BodyResponse</code>
- <code title="patch /api/bodies/{body_id}">client.bodies.<a href="./src/resources/bodies.ts">update</a>(bodyID, { ...params }) -> BodyResponse</code>
- <code title="get /api/bodies">client.bodies.<a href="./src/resources/bodies.ts">list</a>({ ...params }) -> BodyResponsesCursorPage</code>
- <code title="delete /api/bodies/{body_id}">client.bodies.<a href="./src/resources/bodies.ts">delete</a>(bodyID, { ...params }) -> DeletionResponse</code>

# Libraries

Types:

- <code><a href="./src/resources/libraries/libraries.ts">LibraryResponse</a></code>
- <code><a href="./src/resources/libraries/libraries.ts">LibraryListResponse</a></code>
- <code><a href="./src/resources/libraries/libraries.ts">LibraryDeleteResponse</a></code>
- <code><a href="./src/resources/libraries/libraries.ts">LibraryTrashResponse</a></code>

Methods:

- <code title="post /api/libraries">client.libraries.<a href="./src/resources/libraries/libraries.ts">create</a>({ ...params }) -> LibraryResponse</code>
- <code title="get /api/libraries/{library_id}">client.libraries.<a href="./src/resources/libraries/libraries.ts">retrieve</a>(libraryID) -> LibraryResponse</code>
- <code title="patch /api/libraries/{library_id}">client.libraries.<a href="./src/resources/libraries/libraries.ts">update</a>(libraryID, { ...params }) -> LibraryResponse</code>
- <code title="get /api/libraries">client.libraries.<a href="./src/resources/libraries/libraries.ts">list</a>({ ...params }) -> LibraryListResponse</code>
- <code title="delete /api/libraries/{library_id}">client.libraries.<a href="./src/resources/libraries/libraries.ts">delete</a>(libraryID) -> DeletionResponse</code>
- <code title="post /api/libraries/{library_id}/restore">client.libraries.<a href="./src/resources/libraries/libraries.ts">restore</a>(libraryID) -> LibraryResponse</code>
- <code title="post /api/libraries/{library_id}/trash">client.libraries.<a href="./src/resources/libraries/libraries.ts">trash</a>(libraryID) -> DeletionResponse</code>

## Members

Types:

- <code><a href="./src/resources/libraries/members.ts">MembershipPage</a></code>
- <code><a href="./src/resources/libraries/members.ts">MembershipResponse</a></code>

Methods:

- <code title="patch /api/libraries/{library_id}/members/{user_id}">client.libraries.members.<a href="./src/resources/libraries/members.ts">update</a>(userID, { ...params }) -> MembershipResponse</code>
- <code title="get /api/libraries/{library_id}/members">client.libraries.members.<a href="./src/resources/libraries/members.ts">list</a>(libraryID, { ...params }) -> MembershipResponsesCursorPage</code>
- <code title="post /api/libraries/{library_id}/leave">client.libraries.members.<a href="./src/resources/libraries/members.ts">leave</a>(libraryID) -> MembershipResponse</code>
- <code title="delete /api/libraries/{library_id}/members/{user_id}">client.libraries.members.<a href="./src/resources/libraries/members.ts">remove</a>(userID, { ...params }) -> MembershipResponse</code>

## Invitations

Types:

- <code><a href="./src/resources/libraries/invitations.ts">InvitationJoinResponse</a></code>
- <code><a href="./src/resources/libraries/invitations.ts">InvitationLinkResponse</a></code>
- <code><a href="./src/resources/libraries/invitations.ts">InvitationPage</a></code>
- <code><a href="./src/resources/libraries/invitations.ts">InvitationPreviewResponse</a></code>
- <code><a href="./src/resources/libraries/invitations.ts">InvitationResponse</a></code>

Methods:

- <code title="post /api/libraries/invitations">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">create</a>({ ...params }) -> InvitationLinkResponse</code>
- <code title="get /api/libraries/invitations">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">list</a>({ ...params }) -> InvitationResponsesCursorPage</code>
- <code title="post /api/libraries/invitations/{invitation_id}/disable">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">disable</a>(invitationID) -> InvitationResponse</code>
- <code title="post /api/libraries/invitations/{invitation_id}/join">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">join</a>(invitationID, { ...params }) -> InvitationJoinResponse</code>
- <code title="get /api/libraries/invitations/{invitation_id}/link">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">link</a>(invitationID) -> InvitationLinkResponse</code>
- <code title="post /api/libraries/invitations/{invitation_id}/preview">client.libraries.invitations.<a href="./src/resources/libraries/invitations.ts">preview</a>(invitationID, { ...params }) -> InvitationPreviewResponse</code>

# OAuth

Types:

- <code><a href="./src/resources/oauth.ts">AuthURLResponse</a></code>
- <code><a href="./src/resources/oauth.ts">ExchangeResponse</a></code>
- <code><a href="./src/resources/oauth.ts">LogoutEndpointResponse</a></code>

Methods:

- <code title="get /api/oauth/auth-url">client.oauth.<a href="./src/resources/oauth.ts">authURL</a>({ ...params }) -> AuthURLResponse</code>
- <code title="post /api/oauth/exchange">client.oauth.<a href="./src/resources/oauth.ts">exchange</a>({ ...params }) -> ExchangeResponse</code>
- <code title="get /api/oauth/logout-endpoint">client.oauth.<a href="./src/resources/oauth.ts">logoutEndpoint</a>() -> LogoutEndpointResponse</code>

# People

Types:

- <code><a href="./src/resources/people.ts">ClusterMetricsResponse</a></code>
- <code><a href="./src/resources/people.ts">PersonResponse</a></code>
- <code><a href="./src/resources/people.ts">PersonBulkUpdatePeopleResponse</a></code>
- <code><a href="./src/resources/people.ts">PersonDeleteResponse</a></code>

Methods:

- <code title="post /api/people">client.people.<a href="./src/resources/people.ts">create</a>({ ...params }) -> PersonResponse</code>
- <code title="get /api/people/{person_id}">client.people.<a href="./src/resources/people.ts">retrieve</a>(personID, { ...params }) -> PersonResponse</code>
- <code title="patch /api/people/{person_id}">client.people.<a href="./src/resources/people.ts">update</a>(personID, { ...params }) -> PersonResponse</code>
- <code title="get /api/people">client.people.<a href="./src/resources/people.ts">list</a>({ ...params }) -> PersonResponsesCursorPage</code>
- <code title="delete /api/people/{person_id}">client.people.<a href="./src/resources/people.ts">delete</a>(personID) -> DeletionResponse</code>
- <code title="post /api/people/bulk-update">client.people.<a href="./src/resources/people.ts">bulkUpdatePeople</a>({ ...params }) -> PersonBulkUpdatePeopleResponse</code>
- <code title="post /api/people/{person_id}/merge">client.people.<a href="./src/resources/people.ts">merge</a>(personID, { ...params }) -> PersonResponse</code>

# Contributors

Types:

- <code><a href="./src/resources/contributors.ts">ContributorResponse</a></code>

Methods:

- <code title="get /api/contributors">client.contributors.<a href="./src/resources/contributors.ts">list</a>({ ...params }) -> ContributorResponsesCursorPage</code>

# Ping

Types:

- <code><a href="./src/resources/ping.ts">PingGetResponse</a></code>

Methods:

- <code title="get /api/server/ping">client.ping.<a href="./src/resources/ping.ts">get</a>() -> string</code>

# Search

Types:

- <code><a href="./src/resources/search.ts">SearchResponse</a></code>
- <code><a href="./src/resources/search.ts">SearchResultItem</a></code>

Methods:

- <code title="get /api/search">client.search.<a href="./src/resources/search.ts">search</a>({ ...params }) -> SearchResponse</code>
- <code title="post /api/search">client.search.<a href="./src/resources/search.ts">searchAssets</a>({ ...params }) -> SearchResponse</code>

# Stacks

Types:

- <code><a href="./src/resources/stacks.ts">StackResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackRemoveAssetsResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackCreateStackResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackListStacksResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackRetrieveStackResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackSetCoverResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackAddAssetsToStackResponse</a></code>
- <code><a href="./src/resources/stacks.ts">StackDeleteResponse</a></code>

Methods:

- <code title="delete /api/stacks/{stack_id}">client.stacks.<a href="./src/resources/stacks.ts">delete</a>(stackID) -> DeletionResponse</code>
- <code title="post /api/stacks/{stack_id}/assets">client.stacks.<a href="./src/resources/stacks.ts">addAssetsToStack</a>(stackID, { ...params }) -> StackResponse</code>
- <code title="post /api/stacks">client.stacks.<a href="./src/resources/stacks.ts">createStack</a>({ ...params }) -> StackResponse</code>
- <code title="get /api/stacks">client.stacks.<a href="./src/resources/stacks.ts">listStacks</a>({ ...params }) -> StackResponsesCursorPage</code>
- <code title="delete /api/stacks/{stack_id}/assets">client.stacks.<a href="./src/resources/stacks.ts">removeAssets</a>(stackID, { ...params }) -> StackRemoveAssetsResponse</code>
- <code title="get /api/stacks/{stack_id}">client.stacks.<a href="./src/resources/stacks.ts">retrieveStack</a>(stackID) -> StackResponse</code>
- <code title="patch /api/stacks/{stack_id}">client.stacks.<a href="./src/resources/stacks.ts">setCover</a>(stackID, { ...params }) -> StackResponse</code>

# Tasks

Types:

- <code><a href="./src/resources/tasks.ts">TaskResponse</a></code>
- <code><a href="./src/resources/tasks.ts">TaskListResponse</a></code>
- <code><a href="./src/resources/tasks.ts">TaskListForAssetResponse</a></code>

Methods:

- <code title="get /api/tasks/">client.tasks.<a href="./src/resources/tasks.ts">list</a>({ ...params }) -> TaskListResponse</code>
- <code title="get /api/tasks/{task_id}">client.tasks.<a href="./src/resources/tasks.ts">get</a>(taskID) -> TaskResponse</code>
- <code title="get /api/tasks/asset/{asset_id}">client.tasks.<a href="./src/resources/tasks.ts">listForAsset</a>(assetID) -> TaskListForAssetResponse</code>

# Users

Types:

- <code><a href="./src/resources/users.ts">UserResponse</a></code>

Methods:

- <code title="patch /api/users/me">client.users.<a href="./src/resources/users.ts">update</a>({ ...params }) -> UserResponse</code>
- <code title="get /api/users/me">client.users.<a href="./src/resources/users.ts">me</a>() -> UserResponse</code>

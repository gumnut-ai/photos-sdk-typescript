// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Groups of related shots of the same moment, presented as a single unit with a cover asset.
 */
export class Stacks extends APIResource {
  /**
   * Dissolves the stack: the grouping is removed and every member frame returns to
   * loose, individual display. The photos themselves are untouched — nothing is
   * trashed or deleted from the library; like removing assets from an album, this
   * only removes an organizational grouping. Move the assets to trash to soft-delete
   * them. If a concurrent mutation adds a frame mid-delete, returns 409 and nothing
   * is changed; retry the request.
   */
  delete(stackID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.delete(path`/api/stacks/${stackID}`, options);
  }

  /**
   * Adds photos or videos to an existing stack in the same library. Including
   * another stack's pinned cover (`primary_asset_id`) moves its whole stack,
   * including photos in Trash. Other selected photos move individually. If fewer
   * than 2 members remain in a source stack, counting items in Trash, any remaining
   * photo or video becomes ungrouped. The destination keeps its chosen cover and
   * skips existing members.
   *
   * If a concurrent edit causes a 409, the request moves nothing. Retry the same
   * request unless the destination stack is gone.
   */
  addAssetsToStack(
    stackID: string,
    body: StackAddAssetsToStackParams,
    options?: RequestOptions,
  ): APIPromise<StackResponse> {
    return this._client.post(path`/api/stacks/${stackID}/assets`, { body, ...options });
  }

  /**
   * Creates a stack from at least two distinct photos or videos in the same library.
   * Including another stack's pinned cover (`primary_asset_id`) moves its whole
   * stack, including photos in Trash. Other selected photos move individually. If
   * fewer than 2 members remain in a source stack, counting items in Trash, any
   * remaining photo or video becomes ungrouped.
   *
   * If a concurrent edit causes a 409, nothing is created. Retry the same request.
   */
  createStack(body: StackCreateStackParams, options?: RequestOptions): APIPromise<StackResponse> {
    return this._client.post('/api/stacks', { body, ...options });
  }

  /**
   * Returns a paginated list of stacks — assets grouped for collapsed display,
   * whether detected automatically or grouped by the user — ordered by `id`: stable,
   * but arbitrary rather than chronological.
   *
   * Returns stack metadata only; it does not return the assets inside a stack. To
   * get a stack's frames, list assets with `stack_id`.
   *
   * **Pagination** is cursor-based: when `has_more` is true, pass the `id` of the
   * last stack in `data` as `starting_after_id` to fetch the next page.
   */
  listStacks(
    query: StackListStacksParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<StackResponsesCursorPage, StackResponse> {
    return this._client.getAPIList('/api/stacks', CursorPage<StackResponse>, { query, ...options });
  }

  /**
   * Takes the selected photos or videos out of a stack. IDs outside the stack are
   * skipped and returned as `not_in_stack_assets`. Removing its chosen cover clears
   * that choice. If fewer than 2 members remain, they become ungrouped. Photos in
   * Trash count toward the minimum.
   */
  removeAssets(
    stackID: string,
    body: StackRemoveAssetsParams,
    options?: RequestOptions,
  ): APIPromise<StackRemoveAssetsResponse> {
    return this._client.delete(path`/api/stacks/${stackID}/assets`, { body, ...options });
  }

  /**
   * Fetches one stack's metadata by ID. To see its photos, list assets with
   * `stack_id`.
   */
  retrieveStack(stackID: string, options?: RequestOptions): APIPromise<StackResponse> {
    return this._client.get(path`/api/stacks/${stackID}`, options);
  }

  /**
   * Chooses a photo or video in the stack as its cover. The chosen item must be
   * outside Trash. The choice clears if the item leaves the stack.
   */
  setCover(stackID: string, body: StackSetCoverParams, options?: RequestOptions): APIPromise<StackResponse> {
    return this._client.patch(path`/api/stacks/${stackID}`, { body, ...options });
  }
}

export type StackResponsesCursorPage = CursorPage<StackResponse>;

export type StackListStacksResponsesCursorPage = StackResponsesCursorPage;

/**
 * Represents a group of assets displayed as a single tile.
 */
export interface StackResponse {
  /**
   * Unique stack identifier with 'asset*stack*' prefix
   */
  id: string;

  /**
   * Number of live assets in this stack. Excludes trashed members, so it can drop
   * below the number of frames originally grouped.
   */
  asset_count: number;

  /**
   * When this stack was created
   */
  created_at: string;

  /**
   * How a stack came to exist.
   *
   * `auto_burst` marks a stack the burst detector created from the time +
   * EXIF-camera signal; `user` marks a stack a user created or edited (manual
   * create, set-cover, add/remove, unstack). The distinction is what keeps
   * re-detection from stomping a user's correction — the detection pass skips `user`
   * stacks.
   */
  origin: 'auto_burst' | 'user';

  /**
   * When this stack was last updated
   */
  updated_at: string;

  /**
   * IDs of the stack's live members, earliest capture time first — the order an
   * asset list returns for this `stack_id` with `order=asc`. Excludes trashed
   * members, like `asset_count`. Only populated when stacks are listed with
   * `include=asset_ids`; null otherwise.
   */
  asset_ids?: Array<string> | null;

  /**
   * ID of the asset the user pinned as the stack's cover, or null if none is pinned.
   * Null for an auto-detected burst unless a user has since pinned a cover — there
   * is no server-selected default, so a client showing a stack with no pinned cover
   * picks its own. A pinned cover that has been trashed keeps its ID here; it is
   * cleared only once the asset is permanently deleted.
   */
  primary_asset_id?: string | null;
}

export interface StackRemoveAssetsResponse {
  /**
   * Requested asset IDs that were not in the stack when this call ran, so nothing
   * was removed for them (not an error). This includes IDs another request removed
   * first, and IDs that do not exist or belong to another library. A retried request
   * whose first attempt already committed reports that attempt's IDs here, not in
   * `removed_assets`, so a client's Undo may have nothing to re-add. If an earlier
   * request dissolved the stack, the call returns 404 instead.
   */
  not_in_stack_assets: Array<string>;

  /**
   * Asset IDs this call took out of the stack. Each distinct requested ID appears in
   * exactly one of `removed_assets` and `not_in_stack_assets`. Members freed because
   * the stack dissolved are not listed unless they were requested.
   */
  removed_assets: Array<string>;
}

export type StackCreateStackResponse = StackResponse;

export type StackListStacksResponse = StackResponse;

export type StackRetrieveStackResponse = StackResponse;

export type StackSetCoverResponse = StackResponse;

export type StackAddAssetsToStackResponse = StackResponse;

export type StackDeleteResponse = Shared.DeletionResponse;

export interface StackAddAssetsToStackParams {
  /**
   * Asset IDs (with `asset_` prefix) to add to the stack — all in the stack's
   * library.
   */
  asset_ids: Array<string>;
}

export interface StackCreateStackParams {
  /**
   * Asset IDs (with `asset_` prefix) to group into the new stack — at least 2
   * distinct ids, all in the target library.
   */
  asset_ids: Array<string>;

  /**
   * Library to create the stack in. With all-library scope, this ID is optional for
   * a single live (non-trashed) library and required for multiple live libraries.
   * With a credential restricted to selected libraries, always pass an allowed ID or
   * the request returns 403.
   */
  library_id?: string | null;

  /**
   * Asset ID (with `asset_` prefix) to pin as the stack's cover; must be one of
   * `asset_ids`. Omit to leave the cover unpinned — there is no automatic pick, and
   * clients choose their own display cover for an unpinned stack.
   */
  primary_asset_id?: string | null;
}

export interface StackListStacksParams extends CursorPageParams {
  /**
   * Look up specific stacks by ID (max 200; each ID has the `asset_stack_` prefix).
   * Accepts multiple `ids=` query params or a single comma-delimited value (e.g.,
   * `ids=asset_stack_1,asset_stack_2`).
   */
  ids?: Array<string> | null;

  /**
   * Opt-in expansion fields. Supported values: `asset_ids` (each stack's live member
   * IDs). Accepts multiple `include=` query params or a single comma-delimited
   * value. Unknown values return 422.
   */
  include?: Array<string> | null;

  /**
   * Library to list stacks from. With all-library scope, this ID is optional for a
   * single live (non-trashed) library and required for multiple live libraries. With
   * a credential restricted to selected libraries, always pass an allowed ID or the
   * request returns 403.
   */
  library_id?: string | null;

  /**
   * Return only stacks with this provenance.
   */
  origin?: 'auto_burst' | 'user' | null;

  /**
   * Return only the stack that pins this asset (with `asset_` prefix) as its cover.
   */
  primary_asset_id?: string | null;
}

export interface StackRemoveAssetsParams {
  /**
   * Asset IDs (with `asset_` prefix) to pull out of the stack. List assets with
   * `stack_id` to get member IDs. Up to 200 ids per request.
   */
  asset_ids: Array<string>;
}

export interface StackSetCoverParams {
  /**
   * Asset ID (with `asset_` prefix) to pin as the stack's cover. Must be a live,
   * current member of this stack — list assets with `stack_id` to get member IDs.
   */
  primary_asset_id: string;
}

export declare namespace Stacks {
  export {
    type StackResponse as StackResponse,
    type StackRemoveAssetsResponse as StackRemoveAssetsResponse,
    type StackCreateStackResponse as StackCreateStackResponse,
    type StackListStacksResponse as StackListStacksResponse,
    type StackRetrieveStackResponse as StackRetrieveStackResponse,
    type StackSetCoverResponse as StackSetCoverResponse,
    type StackAddAssetsToStackResponse as StackAddAssetsToStackResponse,
    type StackDeleteResponse as StackDeleteResponse,
    type StackResponsesCursorPage as StackResponsesCursorPage,
    type StackListStacksResponsesCursorPage as StackListStacksResponsesCursorPage,
    type StackAddAssetsToStackParams as StackAddAssetsToStackParams,
    type StackCreateStackParams as StackCreateStackParams,
    type StackListStacksParams as StackListStacksParams,
    type StackRemoveAssetsParams as StackRemoveAssetsParams,
    type StackSetCoverParams as StackSetCoverParams,
  };
}

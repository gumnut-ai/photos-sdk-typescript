// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * User-curated collections of assets.
 */
export class AssetsAssociations extends APIResource {
  /**
   * Adds one or more existing assets to the specified album. Assets must already be
   * in the same library as the album (this does not upload new assets). Assets
   * already in the album are silently skipped and returned separately as
   * `duplicate_assets`; missing or different-library IDs are skipped and returned as
   * `not_found_assets`. Idempotent: calling with the same IDs twice leaves the album
   * in the same state.
   */
  add(
    albumID: string,
    body: AssetsAssociationAddParams,
    options?: RequestOptions,
  ): APIPromise<AssetsAssociationAddResponse> {
    return this._client.post(path`/api/albums/${albumID}/assets`, { body, ...options });
  }

  /**
   * Detaches one or more assets from the given album. The assets themselves remain
   * in the library and in any other albums they belong to. IDs not in the album are
   * skipped without error and returned as `not_in_album_assets`. Move assets to
   * trash to soft-delete them entirely. To empty an album completely, list its
   * album-asset links and remove those assets, or move the album itself to trash.
   */
  remove(
    albumID: string,
    body: AssetsAssociationRemoveParams,
    options?: RequestOptions,
  ): APIPromise<AssetsAssociationRemoveResponse> {
    return this._client.delete(path`/api/albums/${albumID}/assets`, { body, ...options });
  }
}

export interface AlbumAssetAssociation {
  /**
   * Asset IDs (with `asset_` prefix) to associate with the album. Up to 200 ids per
   * request.
   */
  asset_ids: Array<string>;
}

export interface AssetsAssociationAddResponse {
  /**
   * Asset IDs newly added to the album by this call.
   */
  added_assets: Array<string>;

  /**
   * Asset IDs that were already in the album and were skipped (idempotent no-op, not
   * an error).
   */
  duplicate_assets: Array<string>;

  /**
   * Asset IDs that were skipped because they do not exist or do not belong to the
   * album's library.
   */
  not_found_assets: Array<string>;
}

export interface AssetsAssociationRemoveResponse {
  /**
   * Requested asset IDs that were not in the album when this call ran, so nothing
   * was removed for them (not an error). This includes IDs another request removed
   * first, and IDs that do not exist or belong to another library. A retried request
   * whose first attempt already committed reports that attempt's IDs here, not in
   * `removed_assets`, so a client's Undo may have nothing to re-add.
   */
  not_in_album_assets: Array<string>;

  /**
   * Asset IDs whose album membership this call removed. Each distinct requested ID
   * appears in exactly one of `removed_assets` and `not_in_album_assets`.
   */
  removed_assets: Array<string>;
}

export interface AssetsAssociationAddParams {
  /**
   * Asset IDs (with `asset_` prefix) to associate with the album. Up to 200 ids per
   * request.
   */
  asset_ids: Array<string>;
}

export interface AssetsAssociationRemoveParams {
  /**
   * Asset IDs (with `asset_` prefix) to associate with the album. Up to 200 ids per
   * request.
   */
  asset_ids: Array<string>;
}

export declare namespace AssetsAssociations {
  export {
    type AlbumAssetAssociation as AlbumAssetAssociation,
    type AssetsAssociationAddResponse as AssetsAssociationAddResponse,
    type AssetsAssociationRemoveResponse as AssetsAssociationRemoveResponse,
    type AssetsAssociationAddParams as AssetsAssociationAddParams,
    type AssetsAssociationRemoveParams as AssetsAssociationRemoveParams,
  };
}
